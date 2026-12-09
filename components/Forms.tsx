"use client";
import { getOrder } from "@/lib/api";
import { useState } from "react";
const V = {
  email: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  phone: (v: string) =>
    /^(\+?234|0)[789][01]\d{8}$/.test(v.replace(/[\s-]/g, "")),
  name: (v: string) => /^[\p{L}][\p{L}\s'.-]{1,59}$/u.test(v.trim()),
};
export { V };
export const Field = ({ id, label, err, area, ...r }: any) => (
  <label htmlFor={id} className="grid gap-1 text-sm text-muted">
    {label}
    {area ? (
      <textarea
        id={id}
        name={id}
        rows={5}
        className="field"
        aria-invalid={!!err}
        {...r}
      />
    ) : (
      <input
        id={id}
        name={id}
        className="field"
        aria-invalid={!!err}
        aria-describedby={`${id}-e`}
        {...r}
      />
    )}
    <span id={`${id}-e`} role="alert" className="min-h-[1em] text-danger">
      {err}
    </span>
  </label>
);
const Hp = () => (
  <input
    name="website"
    tabIndex={-1}
    autoComplete="off"
    aria-hidden
    className="absolute -left-[9999px]"
  />
);
export function ContactForm() {
  const [e, setE] = useState<any>({}),
    [ok, setOk] = useState(false);
  return (
    <form
      noValidate
      className="grid gap-3"
      onSubmit={(ev) => {
        ev.preventDefault();
        const f = ev.currentTarget as any;
        if (f.website.value) return;
        const x: any = {};
        if (!V.name(f.name.value)) x.name = "Enter your name";
        if (!V.email(f.email.value)) x.email = "Enter a valid email";
        if (f.message.value.trim().length < 10)
          x.message = "Please write a little more";
        setE(x);
        if (!Object.keys(x).length) {
          /* POST via api; add Cloudflare Turnstile token */ setOk(true);
          f.reset();
        }
      }}
    >
      <Field
        id="name"
        label="Name"
        autoComplete="name"
        maxLength={60}
        err={e.name}
      />
      <Field
        id="email"
        type="email"
        label="Email"
        autoComplete="email"
        maxLength={120}
        err={e.email}
      />
      <Field
        id="message"
        area
        label="Message"
        maxLength={1500}
        err={e.message}
      />
      <Hp />
      <button className="btn">Send message</button>
      {ok && (
        <p role="status" className="rounded-2xl border border-success p-4">
          Thank you. We will reply soon.
        </p>
      )}
    </form>
  );
}
export function TrackForm() {
  const [e, setE] = useState<any>({}),
    [o, setO] = useState<any>(null),
    [bad, setBad] = useState(false);
  return (
    <>
      <form
        noValidate
        className="grid gap-3"
        onSubmit={async (ev) => {
          ev.preventDefault();
          const f = ev.currentTarget as any;
          const x: any = {};
          if (f.num.value.trim().length < 3) x.num = "Enter your order number";
          if (!V.email(f.email.value)) x.email = "Enter the email used";
          setE(x);
          if (Object.keys(x).length) return;
          setBad(false);
          try {
            // const r = await fetch("/api/order", {
            //   method: "POST",
            //   headers: { "Content-Type": "application/json" },
            //   body: JSON.stringify({
            //     number: f.num.value.trim(),
            //     email: f.email.value.trim(),
            //   }),
            // });
            // if (!r.ok) throw 0;
            // setO(await r.json());
            const r = await getOrder(f.num.value.trim(), f.email.value.trim());
            if (!r) throw 0;
            setO(r);
          } catch {
            setO(null);
            setBad(true);
          }
        }}
      >
        <Field id="num" label="Order number" maxLength={30} err={e.num} />
        <Field
          id="email"
          type="email"
          label="Email"
          maxLength={120}
          err={e.email}
        />
        <button className="btn">Find order</button>
      </form>
      <div aria-live="polite" className="mt-8">
        {bad && (
          <p className="rounded-2xl border border-danger p-4">
            We could not find that order. Check the details and try again.
          </p>
        )}
        {o && (
          <>
            <p className="text-xl">Order {o.number}</p>
            <ol className="mt-4 flex flex-wrap gap-2">
              {o.steps.map((s: string) => (
                <li
                  key={s}
                  className={`rounded-full border px-4 py-1 text-sm ${s === o.status ? "border-primary bg-primary text-on-primary" : "border-line/20"}`}
                >
                  {s}
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </>
  );
}
