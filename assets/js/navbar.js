/* Supervity navbar — behaviour
   No dependencies. Finds every [data-svnb] root (so the same file can be reused
   for more than one embed) and wires:
     - desktop megamenu: hover (pointer devices) + click toggle, one open at a
       time, Escape / outside click / focus-out closes, aria-expanded kept in sync
     - mobile drawer: burger toggles the drawer + scroll lock, accordions for
       each section, Escape closes, resizing back to desktop resets everything
   Markup contract (see navbar.html):
     [data-svnb]                 root
       [data-svnb-item="key"]    trigger (button) for panel "key"
       [data-svnb-panel="key"]   panel
       [data-svnb-burger]        mobile menu button
       [data-svnb-scrim]         scrim behind the mobile drawer
       [data-svnb-mob-sec="key"] mobile accordion section
*/
(function () {
  'use strict';

  var DESKTOP = 1181; // keep in sync with navbar.css
  var HOVER_DELAY = 60;

  function init(root) {
    if (root.dataset.svnbReady) return;
    root.dataset.svnbReady = '1';

    var triggers = [].slice.call(root.querySelectorAll('[data-svnb-item]'));
    var panels = [].slice.call(root.querySelectorAll('[data-svnb-panel]'));
    var burger = root.querySelector('[data-svnb-burger]');
    var scrim = root.querySelector('[data-svnb-scrim]');
    var mobBtns = [].slice.call(root.querySelectorAll('[data-svnb-mob-btn]'));

    /* Webflow wraps a pasted embed in a `.w-embed` div that is only as tall as
       the bar, so `position: sticky` has nowhere to travel and the bar scrolls
       away with the page. Any ancestor that exists purely to hold the embed is
       taken out of layout with `display: contents`, which gives the sticky bar
       the whole page as its containing block. */
    function repairSticky() {
      var el = root.parentElement;
      while (el && el !== document.body && el !== document.documentElement) {
        var wraps = false;
        for (var i = 0; i < el.children.length; i++) {
          var c = el.children[i];
          if (c === root || c.contains(root)) {
            wraps = true;
            continue;
          }
          var t = c.tagName;
          if (t === 'STYLE' || t === 'SCRIPT' || t === 'LINK' || t === 'TEMPLATE' || t === 'NOSCRIPT')
            continue;
          if (!c.textContent.trim() && !c.children.length && !c.getAttribute('src')) continue;
          return; /* a real sibling: this ancestor is page content, leave it alone */
        }
        if (!wraps) return;
        el.classList.add('svnb-root-fix');
        el = el.parentElement;
      }
    }
    repairSticky();

    var openKey = null;
    var hoverTimer = null;
    var hoverOk = window.matchMedia('(hover: hover) and (pointer: fine)');

    function isDesktop() {
      return window.innerWidth >= DESKTOP;
    }

    /* ---------------- desktop megamenu ---------------- */
    function closePanel() {
      if (openKey === null) return;
      openKey = null;
      root.classList.remove('is-open');
      triggers.forEach(function (t) {
        t.classList.remove('is-open');
        t.setAttribute('aria-expanded', 'false');
      });
      panels.forEach(function (p) { p.hidden = true; });
    }

    function openPanel(key) {
      if (openKey === key) return;
      closePanel();
      openKey = key;
      root.classList.add('is-open');
      triggers.forEach(function (t) {
        var on = t.getAttribute('data-svnb-item') === key;
        t.classList.toggle('is-open', on);
        t.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
      panels.forEach(function (p) {
        p.hidden = p.getAttribute('data-svnb-panel') !== key;
      });
    }

    triggers.forEach(function (t) {
      var key = t.getAttribute('data-svnb-item');

      t.addEventListener('click', function (e) {
        // plain links (no panel) navigate; only dropdown triggers toggle
        if (!t.hasAttribute('aria-expanded')) return;
        e.preventDefault();
        if (openKey === key) closePanel();
        else openPanel(key);
      });

      t.addEventListener('pointerenter', function () {
        if (!isDesktop() || !hoverOk.matches) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () { openPanel(key); }, openKey === null ? HOVER_DELAY : 0);
      });
      t.addEventListener('pointerleave', function () {
        if (!isDesktop() || !hoverOk.matches) return;
        clearTimeout(hoverTimer);
        if (openKey === key) {
          hoverTimer = setTimeout(function () {
            if (!root.matches(':hover')) closePanel();
          }, 140);
        }
      });

      // keyboard: Enter/Space toggles (native for <button>), ArrowDown opens,
      // ArrowUp/Down move between top-level items while a panel is open
      t.addEventListener('keydown', function (e) {
        if (!t.hasAttribute('aria-expanded')) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); openPanel(key); focusFirstIn(key); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); closePanel(); }
      });
    });

    function focusFirstIn(key) {
      var p = root.querySelector('[data-svnb-panel="' + key + '"]');
      var first = p && p.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    }

    // keep the panel open while the pointer/focus is inside it
    panels.forEach(function (p) {
      p.addEventListener('pointerleave', function () {
        if (!isDesktop() || !hoverOk.matches) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () {
          if (!root.matches(':hover') && !p.contains(document.activeElement)) closePanel();
        }, 140);
      });
      p.addEventListener('focusout', function (e) {
        if (!isDesktop()) return;
        var next = e.relatedTarget;
        if (next && !p.contains(next) && !root.querySelector('.svnb-nav').contains(next)) closePanel();
      });
    });

    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (openKey !== null) {
          var t = root.querySelector('[data-svnb-item="' + openKey + '"]');
          closePanel();
          if (t) t.focus({ preventScroll: true });
        } else if (root.classList.contains('is-mob')) {
          setMobile(false);
        }
      }
    });

    document.addEventListener('pointerdown', function (e) {
      if (openKey !== null && !root.contains(e.target)) closePanel();
    });

    /* ---------------- mobile drawer ---------------- */
    var mobDrawer = root.querySelector('.svnb-mob');
    var mobClose = root.querySelector('[data-svnb-mob-close]');

    // burger glyph: three bars when closed, an X when the drawer is open
    var BURGER_OPEN = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    var BURGER_CLOSE = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

    // every page gets a visible Close control inside the drawer, injected once
    if (mobDrawer && !mobClose) {
      var head = document.createElement('div');
      head.className = 'svnb-mob-head';
      mobClose = document.createElement('button');
      mobClose.type = 'button';
      mobClose.className = 'svnb-mob-close';
      mobClose.setAttribute('data-svnb-mob-close', '');
      mobClose.setAttribute('aria-label', 'Close menu');
      mobClose.innerHTML =
        BURGER_CLOSE + '<span>Close</span>';
      head.appendChild(mobClose);
      mobDrawer.insertBefore(head, mobDrawer.firstChild);
    }
    if (mobClose) {
      mobClose.addEventListener('click', function () {
        setMobile(false);
        if (burger) burger.focus({ preventScroll: true });
      });
    }

    /* overflow:hidden on html/body is enough on desktop but iOS Safari keeps
       scrolling the page behind a fixed drawer. Pin the body with a negative
       top offset instead, then restore the scroll position on close. */
    var lockY = 0;
    function lockScroll(on) {
      var de = document.documentElement,
        body = document.body;
      de.classList.toggle('svnb-lock', on);
      if (on) {
        lockY = window.pageYOffset || de.scrollTop || 0;
        body.style.position = 'fixed';
        body.style.top = -lockY + 'px';
        body.style.left = '0';
        body.style.right = '0';
        body.style.width = '100%';
      } else if (body.style.position === 'fixed') {
        body.style.position = '';
        body.style.top = '';
        body.style.left = '';
        body.style.right = '';
        body.style.width = '';
        window.scrollTo(0, lockY);
      }
    }

    function setMobile(on) {
      root.classList.toggle('is-mob', on);
      lockScroll(on);
      if (burger) {
        burger.setAttribute('aria-expanded', on ? 'true' : 'false');
        burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
        burger.innerHTML = on ? BURGER_CLOSE : BURGER_OPEN;
      }
      if (mobDrawer) mobDrawer.scrollTop = 0;
      if (!on) closeAllMobSections();
    }

    function closeAllMobSections() {
      mobBtns.forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
        var sec = root.querySelector('[data-svnb-mob-sec="' + b.getAttribute('data-svnb-mob-btn') + '"]');
        if (sec) sec.hidden = true;
      });
    }

    if (burger) {
      burger.addEventListener('click', function () {
        setMobile(!root.classList.contains('is-mob'));
      });
    }
    if (scrim) scrim.addEventListener('click', function () { setMobile(false); });

    mobBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.getAttribute('data-svnb-mob-btn');
        var sec = root.querySelector('[data-svnb-mob-sec="' + key + '"]');
        var willOpen = b.getAttribute('aria-expanded') !== 'true';
        closeAllMobSections();
        if (willOpen && sec) {
          b.setAttribute('aria-expanded', 'true');
          sec.hidden = false;
        }
      });
    });

    // leave the drawer when the viewport grows past the breakpoint
    var raf = 0;
    window.addEventListener('resize', function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        if (isDesktop()) {
          if (root.classList.contains('is-mob')) setMobile(false);
          closePanel();
        }
      });
    }, { passive: true });

    // a link inside the mobile drawer closes it
    [].forEach.call(root.querySelectorAll('.svnb-mob a'), function (a) {
      a.addEventListener('click', function () {
        if (root.classList.contains('is-mob')) setMobile(false);
      });
    });

    // start closed, whatever the markup defaulted to
    closePanel();
  }

  function boot() {
    [].forEach.call(document.querySelectorAll('[data-svnb]'), init);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
