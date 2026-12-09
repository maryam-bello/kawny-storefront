import { NextResponse } from "next/server";
import { storefront, checkoutUrlOk, envOpt } from "@/lib/shopify";
import { getSession } from "@/lib/customer";
import { setCookie, sameOrigin } from "@/lib/session";
import { limited, ipOf } from "@/lib/rate";
// import { CONFIG, BASE_FEE } from "@/lib/config";
export const runtime = "nodejs";
const bad = (m: string, s = 400) =>
  NextResponse.json({ error: m }, { status: s });
const surcharges = (): Record<string, string> => {
  try {
    const o = JSON.parse(envOpt("DELIVERY_SURCHARGE_VARIANTS") || "{}");
    return o && typeof o === "object" ? o : {};
  } catch {
    return {};
  }
};
const MUT = `mutation($input:CartInput!)@inContext(country:NG){cartCreate(input:$input){cart{id checkoutUrl}userErrors{field message}}}`;
export async function POST(req: Request) {
  if (
    !sameOrigin(req) ||
    !req.headers.get("content-type")?.includes("application/json")
  )
    return bad("Forbidden", 403);
  if (limited(ipOf(req), 8))
    return bad("Too many attempts. Please wait a minute.", 429);
  const b = await req.json().catch(() => null);
  const lines = b?.lines;
  if (!Array.isArray(lines) || !lines.length || lines.length > 10)
    return bad("Your cart is empty");
  const sur = surcharges(),
    surIds = new Set(Object.values(sur));
  for (const l of lines)
    if (
      typeof l?.id !== "string" ||
      !/^gid:\/\/shopify\/ProductVariant\/\d+$/.test(l.id) ||
      surIds.has(l.id) ||
      !Number.isInteger(l.qty) ||
      l.qty < 1 ||
      l.qty > 10
    )
      return bad("Invalid cart");


  try {
    const ids = [...new Set<string>(lines.map((l: any) => l.id))];
    const d = await storefront(
      `query($ids:[ID!]!){nodes(ids:$ids){... on ProductVariant{id title availableForSale product{title}}}}`,
      { ids },
    );
    const ok = new Map<string, any>(
      d.nodes.filter(Boolean).map((n: any) => [n.id, n]),
    );
    for (const l of lines) {
      const v = ok.get(l.id);
      if (!v)
        return bad(
          "An item in your cart is no longer available. Please review your cart.",
          409,
        );
      if (!v.availableForSale)
        return bad(`${v.product.title} ${v.title} is out of stock`, 409);
    }
    const input: any = {
  lines: lines.map((l: any) => ({
    merchandiseId: l.id,
    quantity: l.qty,
  })),

  buyerIdentity: {
    countryCode: "NG",
  },
};

    let r: any;
    const s = await getSession().catch(() => null);
    if (s) {
      try {
        r = await storefront(MUT, {
          input: {
            ...input,
            buyerIdentity: { countryCode: "NG", customerAccessToken: s.at },
          },
        });
        if (r.cartCreate.userErrors.length) r = null;
      } catch {
        r = null;
      }
    }
    if (!r) r = await storefront(MUT, { input });
    const c = r.cartCreate;
    if (c.userErrors.length || !c.cart)
      return bad(
        c.userErrors[0]?.message || "We could not start checkout",
        409,
      );
const checkout = new URL(c.cart.checkoutUrl);

// Ensure this checkout belongs to your Shopify store
if (!checkoutUrlOk(checkout.href))
  return bad(
    "Checkout address was not recognised. Please contact us.",
    502,
  );

// Identify this as a headless storefront checkout
checkout.searchParams.set("channel", "headless-storefronts");
    setCookie("ke_cart", c.cart.id, 60 * 60 * 24 * 7); // server-held cart id, used only to detect completion
return NextResponse.json({ url: checkout.href });
  } catch (e) {
    console.error("[checkout]", (e as Error).message);
    return bad(
      "Checkout is temporarily unavailable. Please try again shortly.",
      502,
    );
  }
}
