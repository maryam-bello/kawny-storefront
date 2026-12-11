import Link from "next/link";
import { Arch, Frame } from "@/components/Media";
import { PRODUCT, TRUST, STEPS, REVIEWS, MIN_REVIEWS } from "@/lib/content";
import { naira } from "@/lib/config";

import { getProduct } from "@/lib/api";

const p = await getProduct();

export default function Home() {
  return (
    <>
      {/* HERO: video slot. Replace <div className="ph"> with <video autoPlay muted loop playsInline src="/video/hero.mp4"/> */}
      <section className="relative isolate grid min-h-[86vh] place-items-center overflow-hidden bg-phthalo text-center text-[rgb(var(--ivory))]">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
            src="https://cdn.shopify.com/videos/c/o/v/e53871e8402742e78d15df04e85e02cc.mov"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-black/40" />
        <div className="blob left-[8%] top-[10%] h-72 w-72 bg-[rgb(var(--amber))]" />
        <div className="px-6">
          <p className="eyebrow !text-[rgb(var(--marigold))]">New · Sirius</p>
          <h1 className="mt-5 font-display text-7xl md:text-9xl">Sirius</h1>
          <p className="mx-auto mt-4 max-w-md text-xl opacity-90">
            The body oil with you while you choose your pace.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/products/sirius"
              className="btn !bg-[rgb(var(--marigold))] !text-[rgb(var(--warm-ink))]"
            >
              Shop now
            </Link>
            <Link href="#ritual" className="btn-ghost !border-white/60">
              The ritual
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-label="Why Kawny"
        className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-6 py-20 text-center sm:grid-cols-2 md:grid-cols-4 md:px-8"
      >
        {TRUST.map(([t, d]) => (
          <div
            key={t}
            className="group relative isolate rounded-3xl p-px transition duration-500 hover:-translate-y-1"
          >
            {/* Soft blurred edges */}
            <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.5rem] bg-[rgb(var(--amber))]/25 opacity-70 blur-2xl transition-all duration-500 group-hover:opacity-100 group-hover:blur-3xl" />

            {/* Theme-aware card */}
            <div className="relative h-full overflow-hidden rounded-3xl border border-line/20 bg-surface/80 px-6 py-10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-colors duration-300">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[rgb(var(--amber))]/[0.07] via-transparent to-transparent" />

              <div className="relative">
                <p className="text-xl text-ink">{t}</p>

                <p className="mx-auto mt-3 max-w-[200px] text-sm leading-relaxed text-muted">
                  {d}
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-16 md:px-8">
        <div className="mb-14 text-center">
          <p className="eyebrow">The collection</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Start with Sirius</h2>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          <Link href="/products/sirius" className="group text-center">
            <Arch
              label="Sirius"
              src={p.featuredImage?.url}
              alt={p.featuredImage?.altText || p.title}
              className="aspect-[3/5] transition duration-500 group-hover:-translate-y-2"
            />
            <h3 className="mt-6 text-2xl">{p.title}</h3>
            <p className="text-muted">
              {p.tagline} · from {naira(p.variants[0].price)}
            </p>
            <span className="mt-3 inline-block border-b border-ink/40 pb-0.5 text-sm tracking-wide">
              Shop
            </span>
          </Link>
          {[1, 2].map((i) => (
            <div key={i} className="text-center opacity-70">
              <Arch label="Coming soon" className="aspect-[3/5]" />
              <h3 className="mt-6 text-2xl">Coming soon</h3>
              <p className="text-muted">Next from Kawny</p>
            </div>
          ))}
        </div>
      </section>
      <section
        id="ritual"
        className="relative mx-auto max-w-[1320px] px-6 py-28 md:px-8"
      >
        <div className="blob right-0 top-20 h-80 w-80 bg-[rgb(var(--brass))]" />
        <div className="grid items-center gap-16 md:grid-cols-2">
          <Arch
            label="Ritual"
            src={
              "https://cdn.shopify.com/s/files/1/0779/6532/8551/files/IMG_5133.jpg?v=1796677910"
            }
            alt={"Sirius body oil ritual"}
            className="mx-auto aspect-[3/5] w-full max-w-sm "
          />
          
          <div>
            <p className="eyebrow">The Anchor</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              One minute, after your shower
            </h2>
            <ol className="mt-10 space-y-7">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[44px_1fr] gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-accent text-accent">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-xl">{t}</p>
                    <p className="text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="bg-surface/60 py-28">
        <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-6 md:grid-cols-2 md:px-8">
          <div>
            <p className="eyebrow">What is in it</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              Carrier oils to nourish the skin. Essential oils to soothe your
              mind.
            </h2>
            <p className="mt-6 max-w-lg text-muted">
              No chemical actives. All natural ingredients, blended by hand in
              small batches.
            </p>
            <Link href="/products/sirius" className="btn mt-8">
              See ingredients
            </Link>
          </div>
          <Frame
            label="Ingredients"
            src={
              "https://cdn.shopify.com/s/files/1/0779/6532/8551/files/IMG_5144.jpg?v=1796678009"
            }
            alt={"Sirius ingredients"}
            className="aspect-[5/4]"
          />
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-6 py-32 text-center">
        <p className="font-display text-4xl leading-tight md:text-6xl">
          Choose your pace before the world sets it for you
        </p>
      </section>
      {REVIEWS.length >= MIN_REVIEWS && (
        <section className="mx-auto max-w-[1320px] px-6 pb-8 md:px-8">
          <div className="mb-10">
            <p className="eyebrow">Reviews</p>
            <h2 className="mt-2 text-3xl">What customers say</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {REVIEWS.slice(0, 3).map((r, i) => (
              <figure key={i} className="rounded-3xl border border-line/10 p-8">
                <p aria-label={`${r.rating} out of 5`} className="text-accent">
                  {"★".repeat(Math.max(1, Math.min(5, r.rating)))}
                </p>
                <blockquote className="mt-3 text-muted">{r.text}</blockquote>
                <figcaption className="mt-4 text-sm">{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      {/* put back once we figure out insta integration */}
      {/* <section className="mx-auto max-w-[1320px] px-6 py-24 md:px-8">
        <div className="mb-10 text-center">
          <p className="eyebrow">Instagram</p>
          <h2 className="mt-2 text-3xl">Follow along</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Arch key={i} label="Post" className="aspect-[3/5]" />
          ))}
        </div>
      </section> */}

      <section className="mx-auto max-w-[1320px] px-6 py-20 md:px-8 md:py-28">
        <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl">
          <Frame
            label="Kawny Essence"
            src="https://cdn.shopify.com/s/files/1/0779/6532/8551/files/IMG_5207.jpg?v=1796855193"
            alt="Kawny Essence"
            className="aspect-[4/5] w-full"
          />
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-black/20" />
        </div>
      </section>
    </>
  );
}
