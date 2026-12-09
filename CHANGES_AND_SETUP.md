# Kawny Essence: Shopify Checkout build (final)

## How it works

- Cart stays in the browser. On **Checkout**, the customer picks a delivery area, and the server (`/api/checkout`) re-checks every variant in Shopify, builds a real Shopify cart with `cartCreate` (country NG, delivery area saved as cart attributes) and returns Shopify's `checkoutUrl`. The browser never sends prices.
- Shopify Checkout collects details and payment (Paystack via Shopify's official Paystack app) and creates the order.
- Delivery is yours: Shopify holds a flat shipping rate equal to the base fee (N2,000, Galadimawa zone). Farther zones add a "delivery surcharge" line whose price lives in Shopify, so the browser cannot change it. If a surcharge variant is missing, checkout refuses (fails closed).
- Cart clears only when Shopify confirms the cart was completed (`/api/cart/status`, checked on return to the site, tab focus, and on `/checkout/complete`). Abandoned checkouts keep the cart.
- Tracking: `/track` (order number + email, Admin API read-only, same answer for "no order" and "wrong email"). Signed-in customers also see their orders on `/account`.
- Accounts: Shopify Customer Account API (OAuth 2.0 + PKCE, state + nonce checks). New emails are created at first sign-in (one-time code, no password). Profile page edits first/last name. Tokens live in an AES-256-GCM encrypted httpOnly cookie, never in JavaScript.
- Homepage reviews appear only when `REVIEWS` in `lib/content.ts` has 3 or more entries.

## Delivery zones (centred on Galadimawa; fees are suggestions, edit in `lib/config.ts`)

| Zone                         | Fee    | Surcharge on top of base | Areas                                                                       |
| ---------------------------- | ------ | ------------------------ | --------------------------------------------------------------------------- |
| z1 Galadimawa and neighbours | N2,000 | none                     | Galadimawa, Sun City, Games Village, Kaura, Lokogoma, Kabusa, Dakwo, Duboyi |
| z2 Inner ring                | N3,000 | N1,000                   | Apo, Gaduwa, Dutse, Wumba, Kafe, Lugbe, Life Camp, Jabi, Gwarinpa           |
| z3 Central Abuja             | N4,500 | N2,500                   | Garki, Wuse, Utako, Maitama, Asokoro, Central Area, Katampe, Kado, Guzape   |
| z4 Outskirts                 | N6,500 | N4,500                   | Kubwa, Nyanya, Mpape, Bwari, Kuje, Gwagwalada                               |

## Modified / new / removed files

- EDITED `lib/config.ts` (new zones, `BASE_FEE`), `lib/content.ts` (`REVIEWS`, `MIN_REVIEWS`), `lib/shopify.ts` (removed Paystack key, added checkout URL allow-list), `app/page.tsx` (reviews hidden under 3), `app/[slug]/page.tsx` (zone areas on Delivery page), `app/checkout/page.tsx` (area picker, then redirect to Shopify), `app/checkout/complete/page.tsx`, `app/account/page.tsx`, `components/CartProvider.tsx` (completion check), `components/Forms.tsx` (removed demo login), `next.config.js` (tighter CSP: no browser calls to Shopify).
- NEW `lib/session.ts`, `lib/customer.ts`, `app/api/auth/{login,callback,logout}/route.ts`, `app/api/account/route.ts`, `app/api/cart/status/route.ts`, `components/AccountView.tsx`.
- REWRITTEN `app/api/checkout/route.ts` (Shopify Cart API).
- REMOVED `lib/paystack.ts`, `app/api/paystack/*` (custom Paystack init, verify, webhook and order creation), and all Paystack env vars.
- UNCHANGED: design, product pages, cart drawer, styling, `/track` and `/api/order`.

## Environment variables (all server-side except the two NEXT_PUBLIC ones)

See `.env.example`: NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_GA_ID, SHOPIFY_STORE_DOMAIN, SHOPIFY_API_VERSION, SHOPIFY_TOKEN, SHOPIFY_STOREFRONT_INVENTORY, CHECKOUT_DOMAINS (optional), SHOPIFY_ADMIN_TOKEN, DELIVERY_SURCHARGE_VARIANTS, SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID, SESSION_SECRET. Delete SHOPIFY/PAYSTACK keys you no longer use, and rotate any key that was shared.

## Shopify admin setup (required, in this order)

1. **Paystack:** Settings > Payments > add Paystack (official app), activate it, test mode first. Product prices must be in NGN. Remove any other gateway you do not want shown.
2. **Shipping:** Settings > Shipping and delivery > General profile > Nigeria: one custom rate named "Delivery within Abuja" = **N2,000**. Remove other rates. Tick "Free shipping: no".
3. **Delivery surcharge product:** create one product "Delivery surcharge", uncheck "This is a physical product", with 3 variants priced N1,000 / N2,500 / N4,500, available to your Headless/Storefront sales channel, not in any collection. Put each variant's GID in `DELIVERY_SURCHARGE_VARIANTS` for z2, z3, z4.
4. **Fix the 100ml price** (still N167,700 in Shopify) and set stock.
5. **Tokens:** Storefront token needs product listings and cart read/write. Admin token only `read_orders` (it is no longer used to write anything). Never put either in client code.
6. **Customer accounts:** Settings > Customer accounts > "New customer accounts". Install the Headless sales channel, open its Customer Account API settings, copy the client ID, and add callback URI `https://YOURDOMAIN/api/auth/callback`, JavaScript origin `https://YOURDOMAIN`, logout URI `https://YOURDOMAIN/account`.
7. **After checkout:** Settings > Checkout > customise the thank-you page so "Continue shopping" goes to `https://YOURDOMAIN/checkout/complete`.
8. **Order statuses:** Shopify "fulfilled" shows as Delivered on Track; "in progress" shows as Out for delivery. Mark orders fulfilled when you deliver.

## Security measures

Server-only secrets; prices never trusted from the browser; checkout redirect allow-listed to your Shopify domain; same-origin + JSON checks and rate limits on state-changing routes; OAuth state, nonce and PKCE; encrypted httpOnly Secure SameSite cookies; no account/order enumeration on Track; CSP, HSTS, frame, referrer and permissions headers; fail-closed delivery pricing. Still to do: swap `'unsafe-inline'` scripts for a nonce, use a shared rate-limit store (Redis/host firewall) if you run several servers, and enable 2FA on Shopify and Paystack.

## Verified vs not verified

- Verified: Paystack has an official Shopify app for Nigeria and requires NGN prices; Shopify's Storefront customer-password routes are deprecated in favour of the Customer Account API; TypeScript compiles cleanly.
- **Not verified (I could not reach your store this turn or run a live checkout):** that Paystack is activated and working on your store, your current shipping rates, the exact Customer Account API field names against your API version, and that Shopify drops completed carts as expected. If the first test fails, send me the server log or the error text.
- Not built: saved addresses, changing email/phone (Shopify manages those on its hosted account pages), live review collection.
