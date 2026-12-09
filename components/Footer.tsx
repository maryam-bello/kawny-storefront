"use client";
import Link from "next/link";
import { useState } from "react";
import { CONFIG } from "@/lib/config";
// function Newsletter() {
//   const [msg, setMsg] = useState(
//     "By subscribing you agree to our privacy policy.",
//   );
//   return (
//     <form
//       noValidate
//       onSubmit={(e) => {
//         e.preventDefault();
//         const f = e.currentTarget as any;
//         if (f.website.value) return;
//         setMsg(
//           /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.em.value)
//             ? "Thank you. Please check your inbox to confirm."
//             : "Please enter a valid email.",
//         );
//       }}
//       className="mt-5 max-w-sm"
//     >
//       <label htmlFor="em" className="sr-only">
//         Email address
//       </label>
//       <div className="flex gap-2">
//         <input
//           id="em"
//           name="em"
//           type="email"
//           autoComplete="email"
//           maxLength={120}
//           placeholder="Email address"
//           className="field !border-white/30 !bg-white/10 placeholder:text-white/50"
//         />
//         <button className="btn !bg-[rgb(var(--brass))] !text-[rgb(var(--warm-ink))]">
//           Join
//         </button>
//       </div>
//       <input
//         name="website"
//         tabIndex={-1}
//         autoComplete="off"
//         aria-hidden
//         className="absolute -left-[9999px]"
//       />
//       <p className="mt-2 text-sm opacity-70" aria-live="polite">
//         {msg}
//       </p>
//     </form>
//   );
// }
const col = (t: string, l: [string, string][]) => (
  <div>
    <h3 className="mb-4 text-[12px] uppercase tracking-[.25em] text-[rgb(var(--brass))]">
      {t}
    </h3>
    <ul className="space-y-2">
      {l.map(([a, h]) => (
        <li key={h}>
          <Link
            href={h}
            className="opacity-85 hover:opacity-100 hover:underline"
          >
            {a}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);
export default function Footer() {
  return (
    <footer className="mt-32 bg-phthalo text-[rgb(var(--ivory))]">
      <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-8">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img
              src="/img/logo-gold.png"
              alt="Kawny Essence"
              width={96}
              height={96}
              className="h-24 w-24 rounded-full"
            />
            <p className="mt-5 max-w-xs opacity-80">
              Handmade body care, numbered by hand. Delivered within Abuja.
            </p>
            {/* <Newsletter /> */}
          </div>
          {col("Shop", [
            ["Sirius", "/products/sirius"],
            // ["Track order", "/track"],
            ["Account", "/account"],
          ])}
          {col("Help", [
            ["FAQ", "/faq"],
            ["Delivery", "/delivery"],
            ["Returns and refunds", "/returns"],
            // ["Contact", "/contact"],
          ])}
          {col("Kawny", [
            ["About", "/about"],
            ["Instagram", "https://www.instagram.com/kawny_essence/?hl=en"],
            ["Privacy policy", "/privacy"],
            ["Terms and conditions", "/terms"],
          ])}
        </div>
        <div className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2 text-xs opacity-80">
            {["Visa", "Mastercard", "Verve", "Bank transfer", "USSD"].map(
              (p) => (
                <span
                  key={p}
                  className="rounded-full border border-white/30 px-3 py-1"
                >
                  {p}
                </span>
              ),
            )}
          </div>
          <p className="opacity-70">
            Payments are processed on a secure hosted page.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-2 text-sm opacity-70 md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} Kawny Essence. All rights reserved.
          </p>
          <p>
            <a
              href={CONFIG.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>{" "}
            ·{" "}
            <a href={`mailto:${CONFIG.contact.email}`}>
              {CONFIG.contact.email}
            </a>{" "}
            ·{" "}
            <button
              onClick={() => {
                localStorage.removeItem("ke-consent");
                location.reload();
              }}
            >
              Cookie settings
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}
