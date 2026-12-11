"use client";
import { useState, useEffect } from "react";
import { Frame } from "./Media";
import { useCart } from "./CartProvider";
import { naira } from "@/lib/config";
// import { PRODUCT } from "@/lib/content";
import { StoreProduct } from "@/lib/content";
import ImageCarousel from "./ImageCarousel";

export default function ProductView({ p }: { p: StoreProduct }) {
  const [vi, setVi] = useState(0),
    [q, setQ] = useState(1),
    [img, setImg] = useState(0);
  const { add } = useCart();

  const variants = p?.variants ?? [];
  const v = variants[vi] ?? variants[0];

  const images =
    p.images?.length > 0 ? p.images : p.featuredImage ? [p.featuredImage] : [];

  // Keep selected image index valid if images change.
  useEffect(() => {
    setImg(0);
  }, [p.handle]);

  // const selectedImage = images[img] ?? images[0];

  if (!v) {
    return <p className="p-10">No product variants available.</p>;
  }

  const out = v.stock === "out";
  const availableStock = v.inventory;

  const maxQty = availableStock === null ? 10 : Math.min(availableStock, 10);

  const exceedsStock = availableStock !== null && q > availableStock;

  const cannotAdd = out || exceedsStock;

  const buy = () => {
    if (cannotAdd) {
      alert(`Sorry, only ${availableStock} items are available in stock.`);
      return;
    }
    add({
      id: v.id,
      title: p.title,
      label: v.label,
      price: v.price,
      qty: q,
      stock: v.stock,
      image: images[0]?.url ?? "",
      inventory: v.inventory,
    });
  };

  return (
    <>
      <div className="mx-auto grid w-full max-w-[1320px] min-w-0 gap-8 px-4 pt-6 pb-40 sm:px-6 sm:py-10 md:gap-12 md:px-8 lg:grid-cols-[1.15fr_1fr]">
        {/* PRODUCT GALLERY */}
        <div className="grid min-w-0 gap-3 md:grid-cols-[88px_minmax(0,1fr)] md:gap-4">
          {/* THUMBNAILS */}
          <div className="order-2 flex min-w-0 gap-3 overflow-x-auto pb-1 md:order-1 md:flex-col md:overflow-visible">
            {images.map((image, i) => (
              <button
                key={image.url}
                type="button"
                onClick={() => setImg(i)}
                aria-label={`Image ${i + 1}`}
                className={`rounded-2xl ${
                  img === i ? "ring-1 ring-accent ring-inset" : ""
                }`}
              >
                <Frame
                  src={image.url}
                  alt={image.altText || `${p.title} image ${i + 1}`}
                  className="aspect-square w-16 shrink-0 sm:w-20"
                />
              </button>
            ))}
          </div>
          {/* MAIN IMAGE */}
          {/* MAIN IMAGE */}
          <div className="order-1 md:order-2">
            <ImageCarousel images={images} title={p.title} interval={4000} />
          </div>
        </div>
        {/* PRODUCT INFORMATION */}

        <div className="lg:sticky lg:top-28 lg:self-start">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
            <a href="/">Home</a> / Shop / {p.title}
          </nav>
          <p className="eyebrow">{p.tagline}</p>
          <h1 className="mt-2 text-5xl">{p.title}</h1>
          <p className="mt-4 text-muted">{p.blurb}</p>
          <p className="mt-6 text-3xl">{naira(v.price)}</p>
          <p
            className={`text-sm ${v.stock === "in" ? "text-success" : v.stock === "low" ? "text-warn" : "text-danger"}`}
          >
            {{ in: "In stock", low: "Low stock", out: "Out of stock" }[v.stock]}
          </p>
          {/* VARIANTS */}
          <fieldset className="mt-8">
            <legend className="mb-3 text-sm uppercase tracking-widest text-muted">
              Size
            </legend>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {variants.map((x, i) => (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={i === vi}
                  onClick={() => {
                    setVi(i);
                    setQ(1);
                  }}
                  className={`min-h-[44px] rounded-full border px-4 text-sm sm:px-6 ${
                    i === vi
                      ? "border-primary bg-primary text-on-primary"
                      : "border-line/30"
                  }`}
                >
                  {x.label}
                </button>
              ))}
            </div>
          </fieldset>
          {/* QUANTITY AND CART */}
          <div className="mt-6 flex min-w-0 items-center gap-2 sm:gap-4">
            <div className="inline-flex shrink-0 items-center rounded-full border border-line/30">
              <button
                type="button"
                className="h-12 w-12"
                aria-label="Decrease quantity"
                onClick={() => setQ(Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="w-8 text-center" aria-live="polite">
                {q}
              </span>
              <button
                type="button"
                className="h-12 w-12"
                aria-label="Increase quantity"
                disabled={cannotAdd || q >= maxQty}
                onClick={() => setQ((current) => Math.min(maxQty, current + 1))}
              >
                +
              </button>
            </div>
            <button
              className="btn min-w-0 flex-1 whitespace-nowrap px-3 text-sm sm:text-base"
              disabled={cannotAdd}
              onClick={buy}
            >
              {out ? "Sold out" : `Add to cart · ${naira(v.price * q)}`}
            </button>
          </div>
          <ul className="mt-6 grid gap-1 text-sm text-muted">
            <li>Delivered within Abuja, usually 1 to 3 days</li>
            <li>Pay by card, bank transfer or USSD on a secure page</li>
            {/* <li>Each bottle is hand-numbered</li> */}
          </ul>
          {/* PRODUCT DETAILS */}

          <div className="mt-8">
            {(p.sections ?? []).map(([t, b]) => (
              <details
                key={t}
                className="group border-t border-line/15 py-4 last:border-b"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-xl">
                  {t}
                  <span className="text-accent group-open:hidden">+</span>
                  <span className="hidden text-accent group-open:inline">
                    –
                  </span>
                </summary>
                <p className="mt-3 text-muted">{b}</p>
              </details>
            ))}
            <details className="group border-b border-line/15 py-4">
              <summary className="flex cursor-pointer list-none justify-between text-xl">
                Reviews<span className="text-accent">+</span>
              </summary>
              <p className="mt-3 text-muted">No reviews yet.</p>
            </details>
          </div>
        </div>
      </div>

      {/* MOBILE STICKY CART */}
      <div className="glass fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t border-line/10 px-5 pt-3 pb-16 lg:hidden">
        <strong className="text-xl">{naira(v.price * q)}</strong>
        <button
          className="btn !min-h-[44px]"
          disabled={cannotAdd}
          onClick={buy}
        >
          Add to cart
        </button>
      </div>

      {/* 
      <div className="glass fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-line/10 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
  <strong className="shrink-0 text-lg sm:text-xl">
    {naira(v.price * q)}
  </strong>

  <button
    className="btn min-h-[44px] min-w-0 flex-1 whitespace-nowrap px-3 text-sm sm:text-base"
    disabled={out}
    onClick={buy}
  >
    Add to cart
  </button>
</div>
      */}
    </>
  );
}
