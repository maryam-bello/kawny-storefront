import { NextResponse } from "next/server";
import { storefront } from "@/lib/shopify";
import { getCookie, delCookie } from "@/lib/session";
import { limited, ipOf } from "@/lib/rate";
export const runtime = "nodejs";
/** completed: the Shopify cart no longer exists (order placed or expired) -> the browser clears its cart. open: checkout was started but not finished -> keep the cart. */
export async function GET(req: Request) {
  if (limited(ipOf(req), 30))
    return NextResponse.json({ state: "error" }, { status: 429 });
  const id = getCookie("ke_cart");
  if (!id || !/^gid:\/\/shopify\/Cart\//.test(id))
    return NextResponse.json({ state: "none" });
  try {
    const d = await storefront(
      `query($id:ID!){cart(id:$id){id totalQuantity}}`,
      { id },
    );
    if (!d.cart) {
      delCookie("ke_cart");
      return NextResponse.json({ state: "completed" });
    }
    return NextResponse.json({ state: "open" });
  } catch {
    return NextResponse.json({ state: "error" });
  }
}
