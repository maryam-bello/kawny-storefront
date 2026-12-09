import { TrackForm } from "@/components/Forms";
export const metadata = { title: "Track your order", robots: { index: false } };
export default function P() {
  return (
    <div className="mx-auto max-w-xl px-6 py-20">
      <p className="eyebrow">Orders</p>
      <h1 className="mt-3 mb-10 text-5xl">Track your order</h1>
      <TrackForm />
    </div>
  );
}
