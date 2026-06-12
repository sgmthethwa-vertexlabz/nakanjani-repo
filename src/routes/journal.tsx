import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { Reveal } from "@/components/nakanjani/Reveal";
import { ARTICLES } from "@/data/journal";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — NAKANJANI · Essays from the Atelier" },
      { name: "description", content: "Essays, conversations, and field notes from the NAKANJANI atelier — culture, craft, and the slow life of a garment." },
      { property: "og:title", content: "Journal — NAKANJANI" },
      { property: "og:description", content: "Essays, conversations, and field notes from the atelier." },
      { property: "og:url", content: "https://nakanjani-atelier.lovable.app/journal" },
    ],
    links: [{ rel: "canonical", href: "https://nakanjani-atelier.lovable.app/journal" }],
  }),
  component: JournalPage,
});

const CATEGORIES = ["All", "Story", "Drops", "Culture", "Craft"] as const;

function JournalPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const list = useMemo(() => (cat === "All" ? ARTICLES : ARTICLES.filter((a) => a.category === cat)), [cat]);
  const [featured, ...rest] = list;

  return (
    <SiteLayout>
      <PageHero eyebrow="Editorial" title="The Journal" sub="Long-form essays, conversations, and field notes from the atelier." />

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-12 md:py-16">
        <div className="no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 overflow-x-auto mb-12">
          <div className="flex items-center gap-2 md:gap-3 min-w-max">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full transition-colors ${cat === c ? "bg-foreground text-background border-foreground" : "hover:bg-foreground hover:text-background hover:border-foreground"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {featured && (
          <Reveal>
            <Link to="/journal/$slug" params={{ slug: featured.slug }} className="grid md:grid-cols-2 gap-8 md:gap-14 items-center mb-20 group">
              <div className="relative overflow-hidden bg-muted aspect-[4/3]">
                <img src={featured.image} alt={featured.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]" />
              </div>
              <div>
                <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">— Featured · {featured.category} —</p>
                <h2 className="mt-5 font-display text-4xl md:text-6xl tracking-wide leading-none">{featured.title}</h2>
                <p className="mt-6 font-editorial italic text-lg md:text-xl text-foreground/75 leading-relaxed">{featured.excerpt}</p>
                <div className="mt-6 flex items-center gap-4 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
                  <span>{featured.author}</span><span>·</span><span>{featured.date}</span>
                </div>
                <span className="mt-8 inline-block font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1 group-hover:opacity-60">Read Article →</span>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 80}>
              <Link to="/journal/$slug" params={{ slug: a.slug }} className="block group border hairline overflow-hidden h-full">
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img src={a.image} alt={a.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.05]" />
                </div>
                <div className="p-6">
                  <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{a.category} · {a.date}</p>
                  <h3 className="mt-3 font-display text-2xl tracking-wide">{a.title}</h3>
                  <p className="mt-3 font-editorial italic text-foreground/70">{a.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
