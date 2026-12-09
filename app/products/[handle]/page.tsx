import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import { getProduct } from "@/lib/api";
import { Arch } from "@/components/Media";
export const revalidate = 300; // catalogue refreshes within 5 minutes (SRS NFR-PERF-05)
export async function generateMetadata() {
  return {
    title: "Sirius body oil",
    description:
      "Sirius, a handmade body oil. Natural ingredients, hand-numbered bottles.",
  };
}
export default async function Page({ params }: { params: { handle: string } }) {
  if (params.handle !== "sirius") notFound();

  const p = await getProduct();

  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    description: p.blurb,
    offers: p.variants.map((v) => ({
      "@type": "Offer",
      priceCurrency: "NGN",
      price: v.price,
      availability:
        v.stock === "out"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ld).replace(/</g, "\\u003c"),
        }}
      />
      <ProductView p={p} />
      <section className="mx-auto w-full max-w-[1320px] px-4 py-16 sm:px-6 sm:py-24 md:px-8">
        <h2 className="mb-10 text-center text-3xl">More from Kawny</h2>
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:gap-8">
          {[1, 2].map((i) => (
            <div key={i} className="text-center opacity-70">
              <Arch label="Soon" className="aspect-[3/5]" />
              <p className="mt-4">Coming soon</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
