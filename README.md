# Kumbhvale Candle Co. — Shopify section pack

Five drop-in Online Store 2.0 sections built for a fictional candle brand, Kumbhvale Candle Co. Every section is fully editable in the Shopify theme editor, so the store owner can change text, images and layout without touching code.

Written for Shopify's free **Dawn** theme, and self-contained so they also work in other Online Store 2.0 themes such as Horizon. No apps, no jQuery, no extra libraries.

## What's inside

| Section | What it does |
|---|---|
| `kv-hero` | Full-width banner with responsive images, overlay control, alignment and a call-to-action button. The image loads with high priority for a fast first paint. |
| `kv-featured-collection` | Product grid for any collection, with sale badges, "From" pricing for products with variants, lazy-loaded responsive images. Falls back to all products when the collection is empty, and shows placeholders only in the theme editor. |
| `kv-faq` | Accessible accordion built on `<details>`, with no JavaScript. Optionally outputs FAQ structured data (JSON-LD) for search engines. |
| `kv-testimonials` | Scroll-snap carousel of customer quotes with optional star ratings. Pure CSS. |
| `kv-sticky-atc` | Sticky add-to-cart bar on product pages. Appears once the main product form scrolls out of view, supports variants, and adds to cart through the Ajax Cart API. |

Plus:

- `snippets/kv-responsive-image.liquid` — a reusable responsive image helper (`srcset`, `sizes`, lazy or eager loading).
- `assets/kv-sections.css` — shared styles, themed with CSS custom properties.
- `assets/kv-sticky-atc.js` — a small custom element for the sticky bar.

## Install on a Dawn store

1. In Shopify admin go to **Online Store → Themes → … → Edit code**.
2. Copy each file into the matching folder: `sections/`, `snippets/`, `assets/`.
3. Open **Customize**, click **Add section**, and pick any "KV" section.
4. For the sticky bar, open a product template in the editor and add **KV sticky add to cart**.

Or with Shopify CLI:

```bash
shopify theme pull
# copy the files into sections/, snippets/ and assets/
shopify theme dev
```

## Quality checks

- Passes Shopify Theme Check with no errors or warnings (the helper snippet shows as unused until a theme renders it).
- Keyboard and screen-reader friendly: native `<details>` accordion, labelled variant select, `aria-live` status on add to cart.
- Respects `prefers-reduced-motion`.

## Customising

Brand colours live at the top of `kv-sections.css`:

```css
:root {
  --kv-ink: #2b2420;
  --kv-cream: #f7f1e8;
  --kv-accent: #b5542c;
}
```

Kumbhvale Candle Co. is a made-up brand for this demo.
