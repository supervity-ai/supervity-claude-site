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
- Embeds use the `.svx` root class; the scoped CSS lives under that class, so
  it cannot collide with Webflow styles.
- Heavy pages (home, ai-dimension) load their scoped CSS/JS from
  `embed/<slug>.css` and `embed/<slug>.js` on jsdelivr. Those two files must
  be committed alongside the HTML.

## Page embeds

| Page | Webflow path | Embed | Size | Extra files |
| --- | --- | --- | ---: | --- |
| 404 | `/404` | `404.html` | 5,639 | — |
| __sweep-404.html | `/__sweep/404.html` | `__sweep-404.html.html` | 5,814 | — |
| about | `/about/` | `about.html` | 14,436 | — |
| ai-dimension-auto-graph | `/ai-dimension/auto-graph/` | `ai-dimension-auto-graph.html` | 28,338 | — |
| ai-dimension-works-with | `/ai-dimension/works-with/` | `ai-dimension-works-with.html` | 44,575 | — |
| ai-dimension | `/ai-dimension/` | `ai-dimension.html` | 43,412 | `embed/ai-dimension.css`, `embed/ai-dimension.js` |
| assessment | `/assessment/` | `assessment.html` | 22,863 | — |
| autopilot | `/autopilot/` | `autopilot.html` | 19,536 | — |
| book-a-demo | `/book-a-demo/` | `book-a-demo.html` | 30,678 | — |
| compare | `/compare/` | `compare.html` | 23,716 | — |
| customers | `/customers/` | `customers.html` | 19,610 | — |
| developers | `/developers/` | `developers.html` | 13,762 | — |
| home | `/index.html` | `home.html` | 36,515 | `embed/home.css`, `embed/home.js` |
| industries-building-materials | `/industries/building-materials/` | `industries-building-materials.html` | 21,999 | — |
| industries-consumer-goods-retail | `/industries/consumer-goods-retail/` | `industries-consumer-goods-retail.html` | 22,096 | — |
| industries-defense-government | `/industries/defense-government/` | `industries-defense-government.html` | 22,145 | — |
| industries-energy-utilities | `/industries/energy-utilities/` | `industries-energy-utilities.html` | 22,014 | — |
| industries-financial-services | `/industries/financial-services/` | `industries-financial-services.html` | 22,179 | — |
| industries-manufacturing | `/industries/manufacturing/` | `industries-manufacturing.html` | 22,059 | — |
| industries-pharma-life-sciences | `/industries/pharma-life-sciences/` | `industries-pharma-life-sciences.html` | 22,126 | — |
| industries-real-estate-infrastructure | `/industries/real-estate-infrastructure/` | `industries-real-estate-infrastructure.html` | 22,010 | — |
| industries | `/industries/` | `industries.html` | 14,616 | — |
| leaders | `/leaders/` | `leaders.html` | 33,966 | — |
| manifesto | `/manifesto/` | `manifesto.html` | 15,005 | — |
| pricing | `/pricing/` | `pricing.html` | 26,226 | — |
| products-auto-code | `/products/auto-code/` | `products-auto-code.html` | 22,413 | — |
| products-finance | `/products/finance/` | `products-finance.html` | 26,544 | — |
| products-hr | `/products/hr/` | `products-hr.html` | 25,352 | — |
| products-it | `/products/it/` | `products-it.html` | 26,055 | — |
| products-order-to-cash | `/products/order-to-cash/` | `products-order-to-cash.html` | 25,988 | — |
| products-procure-to-pay | `/products/procure-to-pay/` | `products-procure-to-pay.html` | 26,187 | — |
| products-supply-chain | `/products/supply-chain/` | `products-supply-chain.html` | 25,815 | — |
| products | `/products/` | `products.html` | 27,542 | — |
| resources | `/resources/` | `resources.html` | 10,064 | — |
| roi-workshop | `/roi-workshop/` | `roi-workshop.html` | 18,788 | — |
| trust | `/trust/` | `trust.html` | 27,236 | — |
| why-owned-ai | `/why-owned-ai/` | `why-owned-ai.html` | 20,627 | — |

## Reusable embeds

- **`navbar-embed.html`** — Top navigation, light theme, megamenu + mobile drawer. Includes the Supervity logo (jsdelivr) and the Geologica / Funnel Display fonts. (39,204 chars)
- **`footer-embed.html`** — Dark footer band: logo, blurb, five link columns, legal row. Includes the Supervity logo and fonts. (5,642 chars)

## Notes

- `navbar.html` is the navbar **markup source** used by the site build scripts.
  It is not a Webflow embed — use `navbar-embed.html`.
- The AI Dimension hero is fully inlined: its three orbiting discs are three
  live 3D instances mounted in the same file. There is no iframe.
- `book-a-demo` embeds the JotForm booking form (`form.jotform.com`) exactly as
  the live site does; that is the only iframe in the embeds.
- `ai-dimension/svh-layer.html` and `customers/stories/index.html` are build
  inputs, not published pages, so they have no embed.
