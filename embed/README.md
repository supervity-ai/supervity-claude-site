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
| 404 | `/404` | `404.html` | 5,907 | — |
| about | `/about/` | `about.html` | 15,147 | — |
| ai-assessment | `/ai-assessment/` | `ai-assessment.html` | 23,817 | — |
| ai-dimension-auto-graph | `/ai-dimension/auto-graph/` | `ai-dimension-auto-graph.html` | 29,707 | — |
| ai-dimension-works-with | `/integrations/` | `ai-dimension-works-with.html` | 37,468 | — |
| ai-dimension | `/ai-dimension/` | `ai-dimension.html` | 45,424 | `embed/ai-dimension.css`, `embed/ai-dimension.js` |
| autopilot-delivery-program | `/autopilot-delivery-program/` | `autopilot-delivery-program.html` | 20,508 | — |
| book-a-demo | `/book-a-demo/` | `book-a-demo.html` | 30,678 | — |
| book-an-roi-workshop | `/book-an-roi-workshop/` | `book-an-roi-workshop.html` | 31,962 | — |
| compare | `/compare/` | `compare.html` | 24,512 | — |
| customers | `/customers/` | `customers.html` | 20,673 | — |
| developers | `/developers/` | `developers.html` | 14,374 | — |
| home | `/index.html` | `home.html` | 38,714 | `embed/home.css`, `embed/home.js` |
| industries-building-materials | `/industries/building-materials/` | `industries-building-materials.html` | 22,782 | — |
| industries-consumer-goods-retail | `/industries/consumer-goods-retail/` | `industries-consumer-goods-retail.html` | 22,883 | — |
| industries-defense-government | `/industries/defense-government/` | `industries-defense-government.html` | 22,932 | — |
| industries-energy-utilities | `/industries/energy-utilities/` | `industries-energy-utilities.html` | 22,801 | — |
| industries-financial-services | `/industries/financial-services/` | `industries-financial-services.html` | 22,962 | — |
| industries-manufacturing | `/industries/manufacturing/` | `industries-manufacturing.html` | 22,846 | — |
| industries-pharma-life-sciences | `/industries/pharma-life-sciences/` | `industries-pharma-life-sciences.html` | 22,909 | — |
| industries-real-estate-infrastructure | `/industries/real-estate-infrastructure/` | `industries-real-estate-infrastructure.html` | 22,793 | — |
| industries | `/industries/` | `industries.html` | 15,310 | — |
| integrations | `/integrations/` | `integrations.html` | 37,468 | `embed/integrations.css` |
| leaders | `/leaders/` | `leaders.html` | 35,439 | — |
| manifesto | `/manifesto/` | `manifesto.html` | 16,167 | — |
| pricing | `/pricing/` | `pricing.html` | 27,426 | — |
| products-auto-code-factory | `/products/auto-code-factory/` | `products-auto-code-factory.html` | 23,627 | — |
| products-finance | `/products/finance/` | `products-finance.html` | 28,083 | — |
| products-hr | `/products/hr/` | `products-hr.html` | 26,831 | — |
| products-it | `/products/it/` | `products-it.html` | 27,582 | — |
| products-order-to-cash | `/products/order-to-cash/` | `products-order-to-cash.html` | 27,495 | — |
| products-procure-to-pay | `/products/procure-to-pay/` | `products-procure-to-pay.html` | 27,698 | — |
| products-supply-chain | `/products/supply-chain/` | `products-supply-chain.html` | 27,318 | — |
| products | `/products/` | `products.html` | 28,829 | — |
| resources | `/resources/` | `resources.html` | 10,483 | — |
| roi-workshop | `/roi-workshop/` | `roi-workshop.html` | 19,467 | — |
| trust-center | `/trust-center/` | `trust-center.html` | 27,666 | — |
| why-owned-ai | `/why-owned-ai/` | `why-owned-ai.html` | 21,258 | — |

## Reusable embeds

- **`navbar-embed.html`** — Top navigation, light theme, megamenu + mobile drawer. Includes the Supervity logo (jsdelivr) and the Geologica / Funnel Display fonts. (45,078 chars)
- **`footer-embed.html`** — Dark footer band: logo, blurb, five link columns, legal row. Includes the Supervity logo and fonts. (5,727 chars)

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
