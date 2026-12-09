import "./globals.css";
import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Consent from "@/components/Consent";
import { ThemeInit } from "@/components/ThemeToggle";
/* Centaur is the brand font but needs a licence for web use. Cormorant Garamond is the stand-in; add Centaur via next/font/local to replace it. */
const body = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: "Kawny Essence | Sirius body oil",
    template: "%s | Kawny Essence",
  },
  description:
    "Sirius, a handmade body oil by Kawny Essence. Delivered within Abuja.",
  openGraph: { type: "website", siteName: "Kawny Essence" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={body.variable}>
        <ThemeInit />
        <a href="#main" className="sr-only focus:not-sr-only">
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Consent />
        </CartProvider>
      </body>
    </html>
  );
}
