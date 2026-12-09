"use client";
import { useState, useEffect } from "react";
// import Link from "next/link";
import { useCart } from "@/components/CartProvider";
// import { CONFIG, naira } from "@/lib/config";

export default function Checkout() {
  const { lines, subtotal } = useCart();
  // const [zone, setZone] = useState("");
  // const [note, setNote] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  // const z = CONFIG.zones.find((x) => x.id === zone);

  useEffect(() => {
    if (busy) return;

    if (!lines.length) {
      setErr("Your cart is empty.");
      return;
    }

    const go = async () => {
      setBusy(true);
      setErr("");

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

        const r = await res.json();

        if (!res.ok || !r.url) {
          throw new Error(r.error || "Checkout is temporarily unavailable.");
        }

        const u = new URL(r.url);

        if (u.protocol !== "https:") {
          throw new Error("Unexpected checkout address.");
        }

        localStorage.setItem("ke-checkout", "1");
        window.location.assign(u.href);
      } catch (e: any) {
        setBusy(false);
        setErr(e.message || "Unable to start checkout. Please try again.");
      }
    };
    go();
  }, [lines, busy]);

  return (
    <div className="mx-auto max-w-xl px-6 py-28 text-center">
      {busy ? (
        <>
          <h1 className="text-3xl">Taking you to checkout...</h1>
          <p className="mt-4 text-muted">
            Please wait while we prepare your secure Shopify checkout.
          </p>
        </>
      ) : (
        <>
          <h1 className="text-3xl">Checkout unavailable</h1>
          <p className="mt-4 text-muted">{err}</p>
        </>
      )}
    </div>
  );
}
