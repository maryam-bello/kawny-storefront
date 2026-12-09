import { ContactForm } from "@/components/Forms";
import { CONFIG } from "@/lib/config";
export const metadata = { title: "Contact" };
export default function P() {
  return (
    <div className="mx-auto grid max-w-5xl gap-16 px-6 py-20 md:grid-cols-2">
      <div>
        <p className="eyebrow">Contact</p>
        <h1 className="mt-3 text-5xl">We read every message</h1>
        <p className="mt-6 text-muted">
          {CONFIG.contact.email}
          <br />
          {CONFIG.contact.phone}
          <br />
          {CONFIG.contact.hours}
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
