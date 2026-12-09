"use client";
import { useEffect, useState } from "react";
import { naira } from "@/lib/config";
import { Field } from "./Forms";
export default function AccountView() {
  const [st, setSt] = useState<"loading" | "out" | "in" | "error">("loading");
  const [d, setD] = useState<any>(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  useEffect(() => {
    if (new URLSearchParams(location.search).get("error"))
      setErr("We could not sign you in. Please try again.");
    fetch("/api/account", { cache: "no-store" })
      .then(async (r) => {
        if (r.status === 401) return setSt("out");
        if (!r.ok) return setSt("error");
        setD(await r.json());
        setSt("in");
      })
      .catch(() => setSt("error"));
  }, []);
  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    const f = e.currentTarget as any;
    const r = await fetch("/api/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: f.firstName.value,
        lastName: f.lastName.value,
      }),
    });
    const j = await r.json().catch(() => ({}));
    r.ok
      ? setMsg("Profile updated.")
      : setErr(j.error || "Could not update your profile.");
  };
  const out = async () => {
    const r = await fetch("/api/auth/logout", { method: "POST" });
    const j = await r.json().catch(() => ({}));
    localStorage.removeItem("ke-checkout");
    location.assign(j.url || "/account");
  };
  if (st === "loading") return <p className="text-muted">Loading…</p>;
  if (st === "error")
    return (
      <p role="alert" className="rounded-2xl border border-danger p-4">
        We could not load your account. Please try again shortly.
      </p>
    );
  if (st === "out")
    return (
      <div>
        {err && (
          <p role="alert" className="mb-4 rounded-2xl border border-danger p-4">
            {err}
          </p>
        )}
        <p className="text-muted">
          Sign in or create an account with your email. We will send you a
          one-time code, so there is no password to remember.
        </p>
        <a href="/api/auth/login" className="btn mt-6">
          Sign in or create account
        </a>
      </div>
    );
  return (
    <div className="grid gap-12">
      <form onSubmit={save} className="grid gap-3" noValidate>
        <h2 className="text-2xl">Profile</h2>
        <p className="text-sm text-muted">
          {d.email}
          {d.phone ? ` · ${d.phone}` : ""}
        </p>
        <Field
          id="firstName"
          label="First name"
          defaultValue={d.firstName}
          maxLength={40}
          autoComplete="given-name"
        />
        <Field
          id="lastName"
          label="Last name"
          defaultValue={d.lastName}
          maxLength={40}
          autoComplete="family-name"
        />
        <button className="btn">Save changes</button>
        {msg && (
          <p role="status" className="rounded-2xl border border-success p-3">
            {msg}
          </p>
        )}
        {err && (
          <p role="alert" className="rounded-2xl border border-danger p-3">
            {err}
          </p>
        )}
      </form>
      <div>
        <h2 className="mb-4 text-2xl">Orders</h2>
        {d.orders.length ? (
          d.orders.map((o: any) => (
            <div
              key={o.id}
              className="flex justify-between border-b border-line/10 py-3"
            >
              <span>
                {o.name} · {new Date(o.processedAt).toLocaleDateString("en-NG")}
              </span>
              <span className="text-muted">
                {naira(Number(o.totalPrice.amount))}
              </span>

            </div>
          ))
        ) : (
          <p className="text-muted">No orders yet.</p>
        )}
      </div>
      <button className="btn-ghost w-fit" onClick={out}>
        Sign out
      </button>
    </div>
  );
}
