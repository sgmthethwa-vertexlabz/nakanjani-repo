import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Instagram } from "lucide-react";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";
import { Reveal } from "@/components/nakanjani/Reveal";
import i1 from "@/assets/tee-a1.png.asset.json";

import i2 from "@/assets/tee-a2.png.asset.json";
import i3 from "@/assets/tee-a3.jpg.asset.json";
import i4 from "@/assets/tee-a4.jpg.asset.json";
import i5 from "@/assets/tee-a5.jpg.asset.json";
import i6 from "@/assets/tee-a6.jpg.asset.json";
import i7 from "@/assets/tee-a7.jpg.asset.json";
import i8 from "@/assets/tee-a8.jpg.asset.json";
import i9 from "@/assets/tee-a9.jpg.asset.json";

const GRID = [i1.url, i2.url, i3.url, i4.url, i5.url, i6.url, i7.url, i8.url, i9.url];

const LOOKS = [
  { name: "Lerato · Johannesburg", piece: "Isiqalo Hoodie", img: i2.url },
  { name: "Sipho · Durban", piece: "Ubuntu Overshirt", img: i4.url },
  { name: "Nandi · Cape Town", piece: "Uthando Tee", img: i6.url },
];

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — NAKANJANI · Worn Across South Africa" },
      { name: "description", content: "A living archive of how NAKANJANI is worn — submissions from Durban, Johannesburg, Cape Town and beyond." },
      { property: "og:title", content: "Community — NAKANJANI" },
      { property: "og:description", content: "A living archive of how our pieces are worn across South Africa." },
      { property: "og:image", content: GRID[0] },
      { property: "og:url", content: "https://nakanjani-atelier.lovable.app/community" },
    ],
    links: [{ rel: "canonical", href: "https://nakanjani-atelier.lovable.app/community" }],
  }),
  component: CommunityPage,
});

function CommunityPage() {
  const [handle, setHandle] = useState("");
  const [story, setStory] = useState("");

  return (
    <SiteLayout>
      <PageHero eyebrow="@nakanjani" title="Community" sub="The pieces lived in. The people wearing them." />

      <section className="mx-auto max-w-[1600px] px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {GRID.map((src, i) => (
            <Reveal key={i} delay={i * 40}>
              <a
                href="https://instagram.com/nakanjani"
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-square overflow-hidden bg-muted"
              >
                <img src={src} alt={`Look ${i + 1}`} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500" />
                <Instagram size={20} strokeWidth={1} className="absolute inset-0 m-auto text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t hairline">

        <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-20 md:py-28">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl tracking-wide text-center">Featured Looks</h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-3 gap-6 md:gap-10">
            {LOOKS.map((l, i) => (
              <Reveal key={l.name} delay={i * 120}>
                <div className="group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                    <img src={l.img} alt={l.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]" />
                  </div>
                  <div className="pt-5">
                    <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{l.piece}</p>
                    <h3 className="mt-2 font-display text-2xl tracking-wide">{l.name}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t hairline bg-foreground text-background">
        <div className="mx-auto max-w-2xl px-6 md:px-10 py-20 md:py-28 text-center">
          <p className="font-heading text-[10px] tracking-eyebrow uppercase opacity-60">— Submit Your Look —</p>
          <h2 className="mt-5 font-display text-4xl md:text-6xl tracking-wide leading-none">Be Seen In The Archive</h2>
          <p className="mt-6 font-editorial italic text-lg opacity-80">Tag @nakanjani or send us your look directly — selected entries are featured.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!handle.trim() || !story.trim()) return;
              setHandle("");
              setStory("");
              toast.success("Thank you", { description: "Our team reviews submissions weekly." });
            }}
            className="mt-10 space-y-4 text-left"
          >
            <input value={handle} onChange={(e) => setHandle(e.target.value)} placeholder="@yourhandle" className="w-full bg-transparent border-b border-background/40 focus:border-background outline-none py-3 text-sm placeholder:text-background/40" />
            <textarea value={story} onChange={(e) => setStory(e.target.value)} placeholder="Tell us about the look…" rows={4} className="w-full bg-transparent border-b border-background/40 focus:border-background outline-none py-3 text-sm placeholder:text-background/40" />
            <button className="w-full h-14 border border-background font-heading text-xs tracking-eyebrow uppercase hover:bg-background hover:text-foreground transition-colors">Submit</button>
          </form>
          <div className="mt-10">
            <Link to="/shop" className="font-heading text-[10px] tracking-eyebrow uppercase border-b border-background/60 pb-1 hover:opacity-70">Shop The Looks →</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
