import { notFound } from "next/navigation";
import { PAGES, FAQ } from "@/lib/content";
// import { CONFIG, naira } from "@/lib/config";
export const dynamicParams = false;
export const generateStaticParams = () =>
  [...Object.keys(PAGES), "faq"].map((slug) => ({ slug }));
export function generateMetadata({ params }: { params: { slug: string } }) {
  return { title: params.slug === "faq" ? "FAQ" : PAGES[params.slug]?.title };
}
export default function Page({ params }: { params: { slug: string } }) {
  const isFaq = params.slug === "faq";
  const pg = PAGES[params.slug];
  if (!pg && !isFaq) notFound();
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <p className="eyebrow">Kawny Essence</p>
      <h1 className="mt-3 text-5xl">
        {isFaq ? "Frequently asked questions" : pg.title}
      </h1>
      {pg?.intro && <p className="mt-5 text-xl text-muted">{pg.intro}</p>}
      <div className="mt-12">
        {isFaq
          ? FAQ.map(([q, a]) => (
              <details
                key={q}
                className="group border-t border-line/15 py-5 last:border-b"
              >
                <summary className="flex cursor-pointer list-none justify-between text-xl">
                  {q}
                  <span className="text-accent group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted">{a}</p>
              </details>
            ))
          : pg.blocks.map(([h, p]) => (
              <section key={h} className="mb-9">
                <h2 className="text-2xl">{h}</h2>
                <p className="mt-2 text-muted">{p}</p>
              </section>
            ))}
        {/* {params.slug === "delivery" && (
          <ul className="mt-4 space-y-2">
            {CONFIG.zones.map((z) => (
              <li
                key={z.id}
                className="flex justify-between border-b border-line/10 py-2"
              >
                <span>{z.name}<br/><span className="text-sm text-muted">{z.areas}</span></span>
                <span className="text-muted">
                  {naira(z.fee)} · {z.eta}
                </span>
              </li>
            ))}
          </ul>
        )} */}
      </div>
    </article>
  );
}
