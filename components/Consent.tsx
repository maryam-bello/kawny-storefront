"use client";
import { useEffect, useState } from "react";
import Script from "next/script";
import { CONFIG } from "@/lib/config";
/* Analytics load ONLY after Accept. Google signals stay off. */
export default function Consent() {
  const [c, setC] = useState<string | null | undefined>(undefined);
  useEffect(() => setC(localStorage.getItem("ke-consent")), []);
  const set = (v: string) => {
    localStorage.setItem("ke-consent", v);
    setC(v);
  };
  return (
    <>
      {c === "yes" && CONFIG.gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(CONFIG.gaId)}`}
            strategy="afterInteractive"
          />
          <Script
            id="ga"
            strategy="afterInteractive"
          >{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${CONFIG.gaId}',{allow_google_signals:false,anonymize_ip:true});`}</Script>
        </>
      )}
      {c === null && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="glass fixed bottom-4 left-4 right-4 z-[120] max-w-md rounded-3xl border border-line/10 p-6 shadow-xl"
        >
          <p className="text-[15px]">
            We use analytics cookies only if you agree.{" "}
            <a className="underline" href="/privacy">
              Privacy policy
            </a>
          </p>
          <div className="mt-4 flex gap-3">
            <button className="btn !min-h-[44px]" onClick={() => set("yes")}>
              Accept
            </button>
            <button
              className="btn-ghost !min-h-[44px]"
              onClick={() => set("no")}
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
