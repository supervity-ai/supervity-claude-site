#!/usr/bin/env python3
"""Purge the jsdelivr cache for the embed files after pushing to GitHub.

jsdelivr caches `@main` paths for hours, so a fresh push can keep serving the
previous embed/home.css|js and embed/ai-dimension.css|js. Run this after
`git push`, then re-check.

    python3 tools/purge_cdn.py            # purge + verify
    python3 tools/purge_cdn.py --check    # verify only
"""
import json, subprocess, sys, time, pathlib, urllib.request

REPO = 'supervity-ai/supervity-claude-site'
BRANCH = 'main'
SITE = pathlib.Path('/home/user/supervity-claude-site')
FILES = [
    'embed/home.css', 'embed/home.js',
    'embed/ai-dimension.css', 'embed/ai-dimension.js',
    'assets/img/sxh-bg.webp', 'assets/img/pill-tick.svg',
]
CDN = f'https://cdn.jsdelivr.net/gh/{REPO}@{BRANCH}/'
PURGE = f'https://purge.jsdelivr.net/gh/{REPO}@{BRANCH}/'


def purge(path):
    try:
        with urllib.request.urlopen(PURGE + path, timeout=60) as r:
            d = json.load(r)
        return d.get('status', '?')
    except Exception as e:  # noqa: BLE001
        return f'error: {e}'


def fetch(path):
    req = urllib.request.Request(CDN + path, headers={'Cache-Control': 'no-cache'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def main():
    check_only = '--check' in sys.argv
    if not check_only:
        for f in FILES:
            print(f'purge {f:28s} {purge(f)}')
        time.sleep(5)
    bad = 0
    for f in FILES:
        local = SITE / f
        try:
            remote = fetch(f)
        except Exception as e:  # noqa: BLE001
            print(f'FETCH FAIL {f}: {e}')
            bad += 1
            continue
        if local.exists():
            same = remote == local.read_bytes()
            print(f'{"SAME " if same else "STALE"} {f:28s} cdn={len(remote):,} local={local.stat().st_size:,}')
            if not same:
                bad += 1
        else:
            print(f'ok    {f:28s} cdn={len(remote):,}')
    print('RESULT:', 'all in sync' if not bad else f'{bad} file(s) stale — re-run without --check')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
