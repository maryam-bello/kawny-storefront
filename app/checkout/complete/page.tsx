// "use client";
// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useCart } from "@/components/CartProvider";
// /** Point Shopify's "Continue shopping" / thank-you link here. The cart is cleared only if Shopify confirms the cart was completed. */
// export default function Complete() {
//   const { clear } = useCart();
//   const [s, setS] = useState<"checking" | "done" | "open" | "error">(
//     "checking",
//   );
//   useEffect(() => {
//     fetch("/api/cart/status", { cache: "no-store" })
//       .then((r) => r.json())
//       .then((r) => {
//         if (r.state === "completed" || r.state === "none") {
//           clear();
//           localStorage.removeItem("ke-checkout");
//           setS("done");
//         } else setS(r.state === "open" ? "open" : "error");
//       })
//       .catch(() => setS("error"));
//   }, []);
//   return (
//     <div className="mx-auto max-w-xl px-6 py-28 text-center">
//       <p className="eyebrow">Order</p>
//       {s === "checking" && (
//         <h1 className="mt-3 text-4xl">Checking your order…</h1>
//       )}
//       {s === "done" && (
//         <>
//           <h1 className="mt-3 text-4xl">Thank you</h1>
//           <p className="mt-4 text-muted">
//             Your order is confirmed and a receipt is on its way to your email.
//           </p>
//           <div className="mt-8 flex justify-center gap-3">
//             <Link href="/track" className="btn">
//               Track order
//             </Link>
//             <Link href="/" className="btn-ghost">
//               Continue shopping
//             </Link>
//           </div>
//         </>
//       )}
//       {s === "open" && (
//         <>
//           <h1 className="mt-3 text-4xl">Checkout not finished</h1>
//           <p className="mt-4 text-muted">
//             You have not been charged and your cart is saved.
//           </p>
//           <Link href="/checkout" className="btn mt-8">
//             Back to checkout
//           </Link>
//         </>
//       )}
//       {s === "error" && (
//         <>
//           <h1 className="mt-3 text-4xl">We could not confirm yet</h1>
//           <p className="mt-4 text-muted">
//             If you paid, you will get a receipt by email. Otherwise try again
//             shortly.
//           </p>
//           <Link href="/track" className="btn mt-8">
//             Track order
//           </Link>
//         </>
//       )}
//     </div>
//   );
// }
