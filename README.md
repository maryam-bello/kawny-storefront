# Kawny Essence storefront (Next.js 14, TypeScript, Tailwind)
Run: `npm install` then `npm run dev` (http://localhost:3000). Production: `npm run build && npm start`.

## Structure
```
app/            layout (header, footer, cart, consent), home, products/[handle], checkout, [slug] (about, faq, delivery, returns, privacy, terms), contact, track, account, 404, robots, sitemap
components/     Header, Footer, CartProvider (drawer), ProductView, Forms, Consent, Media (placeholders), ThemeToggle (removable), Icons
lib/config.ts   brand, zones, env-driven backend settings
lib/api.ts      ONE adapter: mock | shopify | ms. Change NEXT_PUBLIC_BACKEND, UI stays the same
lib/content.ts  product copy, FAQ, legal drafts (swap for MS calls later)
app/globals.css ALL colour tokens (RGB triplets) + dark-mode block
public/img/     logos
```
## Colours / dark mode
Edit the variables at the top of `app/globals.css`. Brand swaps: success=Moss, danger=Terracotta, warn=Amber. Remove dark mode: delete the `.dark{}` block, `components/ThemeToggle.tsx`, and its use in `Header.tsx` and `layout.tsx`.
## Backend
`shopify`: set env vars; checkout redirects to Shopify's hosted checkout (Paystack there). `ms`: implement the endpoints in `lib/api.ts` (cookie sessions, CSRF, idempotency key on checkout, versioned payloads).
## Security
CSP + HSTS + frame/referrer/permissions headers in `next.config.js` (swap `'unsafe-inline'` scripts for a nonce middleware before launch). No card fields exist. Redirect allow-list at checkout. React escapes all output; JSON-LD is sanitised. Consent-gated GA4. **The server must repeat all validation, rate-limit, verify Paystack webhooks and re-check price/stock.**
## Placeholders
Hero video (`app/page.tsx`), product/Instagram/banner images (`components/Media.tsx`), ingredients, aroma, 250ml price, business details, delivery zones, legal drafts (counsel review). Centaur needs a web licence; Cormorant Garamond is the stand-in in `layout.tsx`.
## Not yet built
Order confirmation page, account dashboard, receipts, reservation/degraded-mode UI, transactional emails.
