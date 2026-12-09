"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import ThemeToggle from "./ThemeToggle";
import { Bag, Grid, User, X } from "./Icons";
const links = [
  ["Shop", "/products/sirius"],
  ["About", "/about"],
  ["FAQ", "/faq"],
  ["Delivery", "/delivery"],
  // ["Track order", "/track"],
  // ["Contact", "/contact"],
];
export default function Header() {
  const { count, setOpen } = useCart();
  const [m, setM] = useState(false);
  return (
    <>
      <div className="bg-phthalo px-4 py-2 text-center text-[13px] tracking-[.18em] text-[rgb(var(--ivory))] uppercase">
        Delivering within Abuja · Hand-crafted and natural
      </div>
      <header className="glass sticky top-0 z-50 border-b border-line/10">
        <div className="mx-auto grid h-[68px] max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center gap-1 px-2 sm:h-[76px] sm:px-4 md:px-8">
          <div className="flex items-center gap-1">
            <button
              aria-label="Open catalog menu"
              aria-expanded={m}
              onClick={() => setM(true)}
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface"
            >
              <Grid />
            </button>
            <nav
              className="ml-4 hidden gap-7 text-[15px] tracking-wide lg:flex"
              aria-label="Main"
            >
              {links.slice(0, 3).map(([t, h]) => (
                <Link key={h} href={h} className="hover:text-accent">
                  {t}
                </Link>
              ))}
            </nav>
          </div>
          <Link
  href="/"
  aria-label="Kawny Essence home"
  className="flex min-w-0 items-center justify-center"
>
  <img
    src="/img/w-logo-1.png"
    alt="Kawny Essence"
    className="block h-auto w-24 max-w-full object-contain mix-blend-multiply dark:hidden sm:w-32 md:w-36"
  />

  <img
    src="/img/w-logo-2.png"
    alt="Kawny Essence"
    className="hidden h-auto w-24 max-w-full object-contain dark:block sm:w-32 md:w-36"
  />
</Link>
          <div className="flex min-w-0 items-center justify-end gap-0 sm:gap-1">
            <ThemeToggle />
            <Link
              href="/account"
              aria-label="Account"
              className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface"
            >
              <User />
            </Link>
            <button
              aria-label={`Open cart, ${count} items`}
              onClick={() => setOpen(true)}
              className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-surface"
            >
              <Bag />
              {count > 0 && (
                <span className="absolute right-0 top-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[11px] text-ink">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
      <div
        className={`fixed inset-0 z-[80] glass transition ${m ? "opacity-100" : "pointer-events-none opacity-0"}`}
        role="dialog"
        aria-label="Menu"
      >
        <button
          aria-label="Close menu"
          onClick={() => setM(false)}
          className="absolute left-5 top-5 grid h-11 w-11 place-items-center"
        >
          <X />
        </button>
        <nav className="flex h-full flex-col items-center justify-center gap-5 font-display text-5xl">
          {links.map(([t, h]) => (
            <Link
              key={h}
              href={h}
              onClick={() => setM(false)}
              className="hover:text-accent"
            >
              {t}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
