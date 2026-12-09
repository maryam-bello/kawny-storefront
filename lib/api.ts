/* SERVER ONLY data access (used by server components and route handlers). Client code calls /api/* routes. */
import { storefront, admin } from "./shopify";
import { Variant, StoreProduct, PRODUCT } from "./content";
export type { Line } from "./types";

export async function getProduct(
  handle = "sirius",
): Promise<StoreProduct> {
  const d = await storefront(
    `query($h: String!) {
      product(handle: $h) {
        handle
        title
        description
        featuredImage {
          url
          altText
        }
        images(first: 10) {
          nodes {
            url
            altText
          }
        }
        variants(first: 20) {
          nodes {
            id
            title
            availableForSale
            quantityAvailable
            price {
              amount
            }
          }
        }
      }
    }`,
    { h: handle },
  );

  const p = d?.product;

  if (!p) {
    throw new Error(`Product "${handle}" not found in Shopify`);
  }

  const variants: Variant[] = p.variants.nodes.map((v: any) => {
    const inventory =
      typeof v.quantityAvailable === "number"
        ? v.quantityAvailable
        : null;

    const stock: Variant["stock"] =
      !v.availableForSale || inventory === 0
        ? "out"
        : inventory !== null && inventory <= 5
          ? "low"
          : "in";

    return {
      id: v.id,
      label: v.title,
      price: Number(v.price.amount),
      stock,
      inventory,
    };
  });

  return {
    handle: p.handle,
    title: p.title,
    blurb: p.description || "",
    featuredImage: p.featuredImage
      ? {
          url: p.featuredImage.url,
          altText: p.featuredImage.altText,
        }
      : null,
    images: p.images.nodes.map((i: any) => ({
      url: i.url,
      altText: i.altText,
    })),
    variants,
    sections: PRODUCT.sections,
  };
}
const steps = [
  "Pending payment",
  "Paid",
  "Processing",
  "Out for delivery",
  "Delivered",
];
export async function getOrder(number: string, email: string) {
  const n = number.replace(/\D/g, "");
  if (!n || n.length > 10) return null;
  const d = await admin(
    `query($q:String!){orders(first:1,query:$q){nodes{name email displayFinancialStatus displayFulfillmentStatus}}}`,
    { q: `name:#${n}` },
  );
  const o = d.orders.nodes[0];
  if (!o || (o.email || "").toLowerCase() !== email.toLowerCase()) return null; // same reply for "no order" and "wrong email": no enumeration
  const f = o.displayFulfillmentStatus,
    paid = o.displayFinancialStatus === "PAID";
  const status = !paid
    ? "Pending payment"
    : f === "FULFILLED"
      ? "Delivered"
      : f === "IN_PROGRESS" || f === "PARTIALLY_FULFILLED"
        ? "Out for delivery"
        : "Processing";
  return { number: o.name, status, steps };
}
