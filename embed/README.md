# Supervity — Webflow embeds

One embed per page of the site, plus a reusable **navbar** and **footer** embed.
Each file is a single block of HTML you paste into a Webflow **Code Embed**
(50,000-character limit). Nothing else is needed in Webflow — no `<html>`,
no `<head>`, no external stylesheets of your own.

## How to use

1. Create the page in Webflow at the URL in the *Webflow path* column.
2. Drop a **Code Embed** element on the page and paste the contents of the
   matching `embed/<slug>.html` file into it. One embed = one page.
3. Create a Webflow **component** for the navbar (paste
   `embed/navbar-embed.html`) and another for the footer (paste
   `embed/footer-embed.html`). Add those components to every page instead of
   pasting them per page — the page embeds deliberately do not contain a
   navbar or footer.
4. Publish. The embeds only run on published or previewed Webflow pages.

> **Before publishing:** the embeds point at
> `cdn.jsdelivr.net/gh/supervity-ai/supervity-claude-site@main/`. Commit and
> push this `embed/` folder (and any new images) to that repo, or the
> jsdelivr URLs will 404.

## Assets and links

- Every image, font and stylesheet is an absolute `https://cdn.jsdelivr.net/...`
  URL. There are no `data:` image URIs and no relative asset paths.
- Links are root-absolute (`/pricing/`, `/about/`), so they resolve against the
  Webflow domain, not the current directory. Webflow serves `/pricing/` and
  `/pricing` the same, so both spellings work.
- Every class is namespaced: the site's `.card`, `.btn`, `.stack`, `.w`, `.sec`
  become `.svx-card`, `.svx-btn`, `.svx-stack`, `.svx-w`, `.svx-sec`. Webflow
  pages carry their own global CSS and one side would otherwise restyle the
  other. The `.svx` root class is the only shared name, and it scopes the css.
- Heavy pages (home, ai-dimension) load their scoped CSS/JS from
  `embed/<slug>.css` and `embed/<slug>.js` on jsdelivr. Those two files must
  be committed alongside the HTML.

## Page embeds

| Page | Webflow path | Embed | Size | Extra files |
| --- | --- | --- | ---: | --- |
| 404 | `/404` | `404.html` | 5,880 | — |
| about | `/about/` | `about.html` | 15,141 | — |
| ai-dimension-auto-graph | `/ai-dimension/auto-graph/` | `ai-dimension-auto-graph.html` | 29,724 | — |
| ai-dimension-works-with | `/ai-dimension/works-with/` | `ai-dimension-works-with.html` | 37,497 | `embed/ai-dimension-works-with.css` |
| ai-dimension | `/ai-dimension/` | `ai-dimension.html` | 45,424 | `embed/ai-dimension.css`, `embed/ai-dimension.js` |
| assessment | `/assessment/` | `assessment.html` | 23,693 | — |
| autopilot | `/autopilot/` | `autopilot.html` | 20,466 | — |
| book-an-roi-workshop | `/book-an-roi-workshop/` | `book-an-roi-workshop.html` | 31,962 | — |
| compare | `/compare/` | `compare.html` | 24,485 | — |
| customers | `/customers/` | `customers.html` | 20,612 | — |
| developers | `/developers/` | `developers.html` | 14,339 | — |
| home | `/index.html` | `home.html` | 33,904 | `embed/home.css`, `embed/home.js` |
| industries-building-materials | `/industries/building-materials/` | `industries-building-materials.html` | 22,742 | — |
| industries-consumer-goods-retail | `/industries/consumer-goods-retail/` | `industries-consumer-goods-retail.html` | 22,843 | — |
| industries-defense-government | `/industries/defense-government/` | `industries-defense-government.html` | 22,892 | — |
| industries-energy-utilities | `/industries/energy-utilities/` | `industries-energy-utilities.html` | 22,761 | — |
| industries-financial-services | `/industries/financial-services/` | `industries-financial-services.html` | 22,922 | — |
| industries-manufacturing | `/industries/manufacturing/` | `industries-manufacturing.html` | 22,806 | — |
| industries-pharma-life-sciences | `/industries/pharma-life-sciences/` | `industries-pharma-life-sciences.html` | 22,869 | — |
| industries-real-estate-infrastructure | `/industries/real-estate-infrastructure/` | `industries-real-estate-infrastructure.html` | 22,753 | — |
| industries | `/industries/` | `industries.html` | 15,290 | — |
| leaders | `/leaders/` | `leaders.html` | 35,394 | — |
| manifesto | `/manifesto/` | `manifesto.html` | 15,475 | — |
| pricing | `/pricing/` | `pricing.html` | 27,406 | — |
| products-auto-code | `/products/auto-code/` | `products-auto-code.html` | 23,615 | — |
| products-finance | `/products/finance/` | `products-finance.html` | 28,030 | — |
| products-hr | `/products/hr/` | `products-hr.html` | 26,778 | — |
| products-it | `/products/it/` | `products-it.html` | 27,529 | — |
| products-order-to-cash | `/products/order-to-cash/` | `products-order-to-cash.html` | 27,442 | — |
| products-procure-to-pay | `/products/procure-to-pay/` | `products-procure-to-pay.html` | 27,645 | — |
| products-supply-chain | `/products/supply-chain/` | `products-supply-chain.html` | 27,265 | — |
| products | `/products/` | `products.html` | 28,760 | — |
| resources | `/resources/` | `resources.html` | 10,453 | — |
| roi-workshop | `/roi-workshop/` | `roi-workshop.html` | 19,440 | — |
| trust | `/trust/` | `trust.html` | 27,662 | — |
| why-owned-ai | `/why-owned-ai/` | `why-owned-ai.html` | 21,268 | — |

## Reusable embeds

- **`navbar-embed.html`** — Top navigation, light theme, megamenu + mobile drawer. Includes the Supervity logo (jsdelivr) and the Geologica / Funnel Display fonts. (39,150 chars)
- **`footer-embed.html`** — Dark footer band: logo, blurb, five link columns, legal row. Includes the Supervity logo and fonts. (5,672 chars)

## Notes

- `navbar.html` is the navbar **markup source** used by the site build scripts.
  It is not a Webflow embed — use `navbar-embed.html`.
- The AI Dimension hero is fully inlined: its three orbiting discs are three
  live 3D instances mounted in the same file. There is no iframe.
- `book-an-roi-workshop` embeds the JotForm booking form (`form.jotform.com`) exactly as
  the live site does; that is the only iframe in the embeds.
- `ai-dimension/svh-layer.html` and `customers/stories/index.html` are build
  inputs, not published pages, so they have no embed.
- `/trust/` is **hidden for now**: the page is `noindex,nofollow`, removed from
  `sitemap.xml`, and unlinked from the navbar, footer and every page. Its embed
  is still built so the page can be switched back on by restoring the links.
