import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { FAQ } from "@/data/faq";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — NAKANJANI · The Atelier in Durban" },
      { name: "description", content: "Reach the NAKANJANI atelier in Durban — for orders, archive enquiries, press, and private appointments." },
      { property: "og:title", content: "Contact — NAKANJANI" },
      { property: "og:description", content: "Reach the atelier in Durban, South Africa." },
      { property: "og:url", content: "https://nakanjani-atelier.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://nakanjani-atelier.lovable.app/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().min(1, "Subject required").max(200),
  message: z.string().trim().min(1, "Message required").max(2000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const preview = FAQ.flatMap((c) => c.items.map((i) => ({ ...i, category: c.category }))).slice(0, 4);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) { toast.error(r.error.issues[0].message); return; }
    toast.success("Message sent", { description: "We will reply within one business day." });
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <SiteLayout>
      <PageHero eyebrow="Atelier" title="Contact" sub="Durban · Johannesburg · Cape Town" />

      <section className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-[1fr_360px] gap-12 md:gap-20">
        <form onSubmit={submit} className="space-y-5">
          <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Name</span><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm transition-colors" /></label>
          <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Email</span><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm transition-colors" /></label>
          <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Subject</span><input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="mt-2 w-full bg-transparent border-b hairline focus:border-foreground outline-none py-3 text-sm transition-colors" /></label>
          <label className="block"><span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Message</span><textarea required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-2 w-full bg-transparent border hairline focus:border-foreground outline-none p-4 text-sm transition-colors resize-none" /></label>
          <button className="w-full h-14 bg-foreground text-background font-heading text-xs tracking-eyebrow uppercase hover:bg-background hover:text-foreground border border-foreground transition-colors">Send Message</button>
        </form>

        <aside className="space-y-8">
          <div className="border hairline p-6">
            <h3 className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-4">Direct</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="mailto:hello@nakanjani.co.za" className="inline-flex items-center gap-3 hover:opacity-60"><Mail size={16} strokeWidth={1} /> hello@nakanjani.co.za</a></li>
              <li><a href="tel:+27315550100" className="inline-flex items-center gap-3 hover:opacity-60"><Phone size={16} strokeWidth={1} /> +27 31 555 0100</a></li>
              <li><a href="https://maps.google.com/?q=Durban+South+Africa" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:opacity-60"><MapPin size={16} strokeWidth={1} /> Durban, South Africa</a></li>
            </ul>
          </div>

          <div className="border hairline p-6">
            <h3 className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-4">Business Hours</h3>
            <ul className="space-y-2 text-sm font-light">
              <li className="flex justify-between"><span>Mon — Fri</span><span>09:00 – 18:00</span></li>
              <li className="flex justify-between"><span>Saturday</span><span>10:00 – 16:00</span></li>
              <li className="flex justify-between"><span>Sunday</span><span className="text-muted-foreground">Closed</span></li>
            </ul>
          </div>

          <div className="border hairline p-6">
            <h3 className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-4">Follow</h3>
            <div className="flex gap-3">
              {[
                { href: "https://instagram.com", Icon: Instagram, label: "Instagram" },
                { href: "https://facebook.com", Icon: Facebook, label: "Facebook" },
                { href: "https://youtube.com", Icon: Youtube, label: "YouTube" },
              ].map(({ href, Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="h-10 w-10 border hairline flex items-center justify-center hover:bg-foreground hover:text-background hover:border-foreground transition-colors">
                  <Icon size={16} strokeWidth={1} />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="bg-muted py-16 md:py-24">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-display text-3xl md:text-5xl tracking-wide">FAQ</h2>
            <Link to="/faq" className="font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">View All →</Link>
          </div>
          <ul className="divide-y hairline border-y hairline">
            {preview.map((i) => (
              <li key={i.q} className="py-6">
                <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{i.category}</p>
                <p className="mt-2 font-display text-xl md:text-2xl tracking-wide">{i.q}</p>
                <p className="mt-2 font-editorial italic text-foreground/75">{i.a}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}
