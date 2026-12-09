import AccountView from "@/components/AccountView";
export const metadata = { title: "Account", robots: { index: false } };
export default function P() {
  return (
    <div className="mx-auto max-w-lg px-6 py-20">
      <p className="eyebrow">Account</p>
      <h1 className="mt-3 mb-8 text-5xl">Your account</h1>
      <AccountView />
    </div>
  );
}
