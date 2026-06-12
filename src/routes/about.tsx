import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { Reveal } from "@/components/nakanjani/Reveal";
import { Philosophy } from "@/components/nakanjani/Philosophy";
import { Origin } from "@/components/nakanjani/Origin";
import origin from "@/assets/tee-a4.jpg.asset.json";
import craft from "@/assets/tee-a6.jpg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — NAKANJANI · The Atelier in Durban" },
      { name: "description", content: "NAKANJANI is a South African luxury fashion house from Durban, translating Zulu narrative into heavyweight, hand-finished cotton garments." },
      { property: "og:title", content: "About — NAKANJANI" },
      { property: "og:description", content: "Local stories. Global luxury. Born in Durban." },
      { property: "og:image", content: origin.url },
      { property: "og:url", content: "https://nakanjani-atelier.lovable.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://nakanjani-atelier.lovable.app/about" }],
  }),
  component: AboutPage,
});


function AboutPage() {
  return (
    <SiteLayout>
      <PageHero eyebrow="The House" title="Our Story" sub="Born in Durban. Worn nakanjani — by any means." />

      <section className="mx-auto max-w-[1100px] px-6 md:px-10 py-20 md:py-28">
        <Reveal>
          <p className="font-editorial italic text-2xl md:text-3xl leading-relaxed text-foreground/80">
            NAKANJANI began as a phrase before it became a label — a Zulu word for an act done with full intent. We
            translate that intent into garments: heavyweight, slow-made, carrying the weight of language and place.
          </p>
        </Reveal>
      </section>

      <section className="border-t hairline">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-20 md:py-28 grid md:grid-cols-2 gap-10 md:gap-20 items-center">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <img src={origin.url} alt="The atelier" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">— Origin —</p>
              <h2 className="mt-5 font-display text-4xl md:text-6xl tracking-wide leading-none">Where We Began</h2>
              <p className="mt-6 font-editorial italic text-lg text-foreground/75">
                Durban. A warehouse off Florida Road. Two cutters, a 280gsm cotton, and a question that wouldn't
                leave us: what does South African luxury look like if it isn't borrowed?
              </p>
              <p className="mt-4 text-sm font-light text-foreground/70">
                The first run was twenty-five pieces, hand-numbered. The second was forty. Every release since has
                been a continuation of that same question, asked in heavier cloth.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t hairline bg-foreground text-background">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-20 md:py-28 grid md:grid-cols-3 gap-10">
          {[
            { n: "01", t: "Heritage", d: "isiZulu, ubuntu, and a continent's worth of unwritten archive." },
            { n: "02", t: "Craft", d: "Small-batch production. Numbered editions. Garments built to be kept." },
            { n: "03", t: "Quiet Luxury", d: "No logos shouting. The work speaks at the weight of the cotton." },
          ].map((p, i) => (
            <Reveal key={p.n} delay={i * 120}>
              <div>
                <p className="font-heading text-[10px] tracking-eyebrow uppercase opacity-60">— {p.n} —</p>
                <h3 className="mt-5 font-display text-3xl md:text-4xl tracking-wide">{p.t}</h3>
                <p className="mt-4 font-editorial italic text-lg opacity-80">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t hairline">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-20 md:py-28 grid md:grid-cols-2 gap-10 md:gap-20 items-center">
          <Reveal>
            <div>
              <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">— The Craft —</p>
              <h2 className="mt-5 font-display text-4xl md:text-6xl tracking-wide leading-none">A Slow House</h2>
              <p className="mt-6 font-editorial italic text-lg text-foreground/75">
                We do not chase seasons. Standard Core is always available. Mid-Tier is produced in small batches.
                Archive is numbered, signed, and never repeated.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/collections" className="btn-luxe btn-luxe-ghost-hover">Explore Collections</Link>
                <Link to="/journal" className="btn-luxe btn-luxe-ghost-hover">Read The Journal</Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[4/5] overflow-hidden bg-muted order-first md:order-last">
              <img src={craft.url} alt="The craft" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>
      <Philosophy />
      <Origin />
    </SiteLayout>
  );
}

