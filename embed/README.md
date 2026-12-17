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
| 404 | `/404` | `404.html` | 5,899 | — |
| __sweep-404.html | `/__sweep/404.html` | `__sweep-404.html.html` | 5,814 | — |
| about | `/about/` | `about.html` | 15,131 | — |
| ai-assessment | `/ai-assessment/` | `ai-assessment.html` | 23,801 | — |
| ai-dimension-auto-graph | `/ai-dimension/auto-graph/` | `ai-dimension-auto-graph.html` | 29,691 | — |
| ai-dimension-works-with | `/integrations/` | `ai-dimension-works-with.html` | 37,460 | — |
| ai-dimension | `/ai-dimension/` | `ai-dimension.html` | 45,424 | `embed/ai-dimension.css`, `embed/ai-dimension.js` |
| autopilot-delivery-program | `/autopilot-delivery-program/` | `autopilot-delivery-program.html` | 20,492 | — |
| book-a-demo | `/book-a-demo/` | `book-a-demo.html` | 30,678 | — |
| compare | `/compare/` | `compare.html` | 24,015 | — |
| customers | `/customers/` | `customers.html` | 20,620 | — |
| developers | `/developers/` | `developers.html` | 14,366 | — |
| home | `/index.html` | `home.html` | 38,690 | `embed/home.css`, `embed/home.js` |
| industries-building-materials | `/industries/building-materials/` | `industries-building-materials.html` | 22,766 | — |
| industries-consumer-goods-retail | `/industries/consumer-goods-retail/` | `industries-consumer-goods-retail.html` | 22,867 | — |
| industries-defense-government | `/industries/defense-government/` | `industries-defense-government.html` | 22,916 | — |
| industries-energy-utilities | `/industries/energy-utilities/` | `industries-energy-utilities.html` | 22,785 | — |
| industries-financial-services | `/industries/financial-services/` | `industries-financial-services.html` | 22,946 | — |
| industries-manufacturing | `/industries/manufacturing/` | `industries-manufacturing.html` | 22,830 | — |
| industries-pharma-life-sciences | `/industries/pharma-life-sciences/` | `industries-pharma-life-sciences.html` | 22,893 | — |
| industries-real-estate-infrastructure | `/industries/real-estate-infrastructure/` | `industries-real-estate-infrastructure.html` | 22,777 | — |
| industries | `/industries/` | `industries.html` | 15,294 | — |
| integrations | `/integrations/` | `integrations.html` | 37,460 | `embed/integrations.css` |
| leaders | `/leaders/` | `leaders.html` | 35,431 | — |
| manifesto | `/manifesto/` | `manifesto.html` | 16,151 | — |
| pricing | `/pricing/` | `pricing.html` | 27,410 | — |
| products-auto-code-factory | `/products/auto-code-factory/` | `products-auto-code-factory.html` | 23,611 | — |
| products-finance | `/products/finance/` | `products-finance.html` | 28,067 | — |
| products-hr | `/products/hr/` | `products-hr.html` | 26,815 | — |
| products-it | `/products/it/` | `products-it.html` | 27,566 | — |
| products-order-to-cash | `/products/order-to-cash/` | `products-order-to-cash.html` | 27,479 | — |
| products-procure-to-pay | `/products/procure-to-pay/` | `products-procure-to-pay.html` | 27,682 | — |
| products-supply-chain | `/products/supply-chain/` | `products-supply-chain.html` | 27,302 | — |
| products | `/products/` | `products.html` | 28,813 | — |
| resources | `/resources/` | `resources.html` | 10,475 | — |
| roi-workshop | `/roi-workshop/` | `roi-workshop.html` | 32,248 | — |
| trust-center | `/trust-center/` | `trust-center.html` | 27,650 | — |
| why-owned-ai | `/why-owned-ai/` | `why-owned-ai.html` | 21,242 | — |

## Reusable embeds

- **`navbar-embed.html`** — Top navigation, light theme, megamenu + mobile drawer. Includes the Supervity logo (jsdelivr) and the Geologica / Funnel Display fonts. (45,080 chars)
- **`footer-embed.html`** — Dark footer band: logo, blurb, five link columns, legal row. Includes the Supervity logo and fonts. (5,727 chars)

## Notes

- `navbar.html` is the navbar **markup source** used by the site build scripts.
  It is not a Webflow embed — use `navbar-embed.html`.
- The AI Dimension hero is fully inlined: its three orbiting discs are three
  live 3D instances mounted in the same file. There is no iframe.
- `roi-workshop` embeds the JotForm booking form (`form.jotform.com`) exactly as
  the live site does; that is the only iframe in the embeds. The iframe sizes
  itself from the form's `setHeight` message, falling back to 380px.
- `/book-an-roi-workshop/` and `/book-a-demo/` are redirect stubs to `/roi-workshop/`,
  so neither has an embed.
- `ai-dimension/svh-layer.html` and `customers/stories/index.html` are build
  inputs, not published pages, so they have no embed.
- The Trust Center lives at `/trust-center/`, is linked from the navbar and
  footer, and is listed in `sitemap.xml`.
