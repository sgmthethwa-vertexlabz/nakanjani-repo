import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { FAQ } from "@/data/faq";

export const Route = createFileRoute("/faq")({
  head: () => {
    const url = "https://nakanjani-atelier.lovable.app/faq";
    return {
      meta: [
        { title: "FAQ — NAKANJANI" },
        { name: "description", content: "Frequently asked questions about orders, shipping, returns, payments and sizing at NAKANJANI." },
        { property: "og:title", content: "FAQ — NAKANJANI" },
        { property: "og:description", content: "Answers on orders, shipping, returns, payments and sizing." },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.flatMap((cat) =>
              cat.items.map((it) => ({
                "@type": "Question",
                name: it.q,
                acceptedAnswer: { "@type": "Answer", text: it.a },
              }))
            ),
          }),
        },
      ],
    };
  },
  component: FaqPage,
});

function FaqPage() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <SiteLayout>
      <PageHero eyebrow="Support" title="FAQ" sub="Answers to the questions we hear most often." />

      <section className="mx-auto max-w-3xl px-6 md:px-10 py-16 md:py-24 space-y-14">
        {FAQ.map((cat) => (
          <div key={cat.category}>
            <h2 className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-6">— {cat.category} —</h2>
            <div className="divide-y hairline border-t border-b hairline">
              {cat.items.map((it) => {
                const key = cat.category + it.q;
                const isOpen = open === key;
                return (
                  <button key={key} type="button" onClick={() => setOpen(isOpen ? null : key)} className="w-full text-left py-5 group">
                    <div className="flex items-center justify-between gap-6">
                      <span className="font-display text-lg md:text-xl tracking-wide">{it.q}</span>
                      <ChevronDown size={18} strokeWidth={1} className={`shrink-0 transition-transform duration-500 ${isOpen ? "rotate-180" : ""}`} />
                    </div>
                    <div className={`grid transition-[grid-template-rows] duration-500 ${isOpen ? "grid-rows-[1fr] mt-3" : "grid-rows-[0fr]"}`}>
                      <p className="overflow-hidden font-editorial italic text-foreground/75">{it.a}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="text-center pt-6">
          <p className="font-editorial italic text-foreground/70">Still have a question?</p>
          <Link to="/contact" className="mt-4 inline-block font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 hover:opacity-60">Contact The Atelier →</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
