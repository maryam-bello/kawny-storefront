import Link from "next/link";
export default function NF() {
  return (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-5xl">Page not found</h1>
      <p className="mt-4 text-muted">That page is not here.</p>
      <Link href="/" className="btn mt-8">
        Back home
      </Link>
    </div>
  );
}
