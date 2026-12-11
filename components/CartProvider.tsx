"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import Link from "next/link";
import type { Line } from "@/lib/types";
import { naira } from "@/lib/config";
import { X } from "./Icons";
type Ctx = {
  lines: Line[];
  count: number;
  subtotal: number;
  add: (l: Line) => void;
  setQty: (id: string, q: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (b: boolean) => void;
};
const C = createContext<Ctx>(null as any);
export const useCart = () => useContext(C);
const safe = (raw: string | null): Line[] => {
  try {
    const a = JSON.parse(raw || "[]");
    return Array.isArray(a)
      ? a.filter(
          (l) =>
            l &&
            typeof l.id === "string" &&
            Number.isInteger(l.qty) &&
            l.qty > 0 &&
            l.qty <= 20,
        )
      : [];
  } catch {
    return [];
  }
};
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, set] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  useEffect(() => {
    set(safe(localStorage.getItem("ke-cart")));
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("ke-cart", JSON.stringify(lines));
  }, [lines, ready]);
  // Clear the cart once Shopify confirms the order was completed (checkout happens on Shopify, so we ask the server).
  useEffect(() => {
    if (!ready) return;
    const check = async () => {
      if (localStorage.getItem("ke-checkout") !== "1") return;
      try {
        const r = await (
          await fetch("/api/cart/status", { cache: "no-store" })
        ).json();
        if (r.state === "completed") {
          set([]);
          localStorage.removeItem("ke-checkout");
        } else if (r.state === "none") localStorage.removeItem("ke-checkout");
      } catch {}
    };
    check();
    const v = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", v);
    addEventListener("pageshow", check);
    return () => {
      document.removeEventListener("visibilitychange", v);
      removeEventListener("pageshow", check);
    };
  }, [ready]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  const goToCheckout = async () => {
    if (checkoutBusy || !lines.length) return;

    setCheckoutBusy(true);
    setCheckoutError("");
    setOpen(false);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lines: lines.map((l) => ({
            id: l.id,
            qty: l.qty,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || "Checkout is temporarily unavailable.");
      }

      const url = new URL(data.url);

      if (url.protocol !== "https:") {
        throw new Error("Invalid checkout address.");
      }

      localStorage.setItem("ke-checkout", "1");

      window.location.assign(url.href);
    } catch (error: any) {
      setCheckoutBusy(false);
      setCheckoutError(error.message || "Unable to start checkout.");
      setOpen(true);
    }
  };

  const add = (l: Line) => {
    set((a) => {
      const existing = a.find((x) => x.id === l.id);

      const currentQty = existing?.qty ?? 0;

      // Respect available inventory
      const maxStock = l.inventory === null ? 20 : Math.min(l.inventory, 20);

      const newQty = Math.min(currentQty + l.qty, maxStock);

      if (newQty <= 0) return a;

      if (existing) {
        return a.map((x) => (x.id === l.id ? { ...x, qty: newQty } : x));
      }

      return [...a, { ...l, qty: Math.min(l.qty, maxStock) }];
    });

    setOpen(true);
  };

  const setQty = (id: string, q: number) =>
    set((a) =>
      a
        .map((x) => {
          if (x.id !== id) return x;

          const maxStock =
            x.inventory === null ? 10 : Math.min(x.inventory, 10);

          return {
            ...x,
            qty: Math.min(q, maxStock),
          };
        })
        .filter((x) => x.qty > 0),
    );

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0),
    count = lines.reduce((s, l) => s + l.qty, 0);
  return (
    <C.Provider
      value={{
        lines,
        count,
        subtotal,
        add,
        setQty,
        clear: () => set([]),
        open,
        setOpen,
      }}
    >
      {children}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[90] bg-phthalo/30 backdrop-blur-sm transition ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-label="Your cart"
        aria-hidden={!open}
        className={`fixed right-0 top-0 bottom-0 z-[100] flex w-full max-w-md flex-col bg-bg pb-16 shadow-2xl transition-transform duration-300 ${open ? "" : "translate-x-full"}`}
      >
        <header className="flex items-center justify-between bg-phthalo px-6 py-5 text-[rgb(var(--ivory))]">
          <h2 className="text-xl tracking-wide">Your cart ({count})</h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={() => setOpen(false)}
          >
            <X />
          </button>
        </header>
        <div className="flex-1 overflow-auto px-6">
          {lines.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-muted">Your cart is empty.</p>
              <Link
                href="/products/sirius"
                onClick={() => setOpen(false)}
                className="btn mt-6"
              >
                Shop Sirius
              </Link>
            </div>
          ) : (
            lines.map((l) => (
              <div
                key={l.id}
                className="grid grid-cols-[84px_1fr_auto] gap-4 border-b border-line/10 py-5"
              >
                <div className="ph aspect-[4/5] overflow-hidden rounded-xl">
                  {l.image && (
                    <img
                      src={l.image}
                      alt={l.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div>
                  <p>{l.title}</p>
                  <p className="text-sm text-muted">
                    {l.label} · {naira(l.price)}
                  </p>
                  <div className="mt-2 inline-flex items-center rounded-full border border-line/20">
                    <button
                      type="button"
                      className="h-10 w-10"
                      aria-label="Decrease"
                      onClick={() => setQty(l.id, l.qty - 1)}
                    >
                      −
                    </button>
                    <span className="w-6 text-center">{l.qty}</span>

                    <button
                      type="button"
                      className="h-10 w-10"
                      aria-label="Increase"
                      disabled={
                        l.qty >=
                        (l.inventory === null ? 10 : Math.min(l.inventory, 10))
                      }
                      onClick={() => setQty(l.id, l.qty + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <p>{naira(l.price * l.qty)}</p>
              </div>
            ))
          )}
        </div>
        <footer className="relative z-10 space-y-3 border-t border-line/10 bg-bg px-6 py-5">
          <div className="flex justify-between text-xl">
            <span>Subtotal</span>
            <span>{naira(subtotal)}</span>
          </div>
          <p className="text-sm text-muted">
            Delivery within Abuja is calculated at checkout. Prices include
            applicable taxes.
          </p>
          {checkoutError && (
            <p role="alert" className="text-sm text-danger">
              {checkoutError}
            </p>
          )}

          <button
            type="button"
            onClick={goToCheckout}
            disabled={!lines.length || checkoutBusy}
            className={`btn w-full ${
              lines.length ? "" : "pointer-events-none opacity-40"
            }`}
          >
            {checkoutBusy ? "Preparing secure checkout..." : "Checkout"}
          </button>
        </footer>
      </aside>
    </C.Provider>
  );
}
