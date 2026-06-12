import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { Reveal } from "./Reveal";
import i1 from "@/assets/tee-a1.png.asset.json";
import i2 from "@/assets/tee-a2.png.asset.json";
import i3 from "@/assets/tee-a3.jpg.asset.json";
import i4 from "@/assets/tee-a4.jpg.asset.json";
import i5 from "@/assets/tee-a5.jpg.asset.json";
import i6 from "@/assets/tee-a6.jpg.asset.json";
import i7 from "@/assets/tee-a7.jpg.asset.json";
import i8 from "@/assets/tee-a8.jpg.asset.json";

const IMAGES = [i1.url, i2.url, i3.url, i4.url, i5.url, i6.url, i7.url, i8.url];

const SPANS = [
  "row-span-2",
  "row-span-1",
  "row-span-1",
  "row-span-2",
  "row-span-1",
  "row-span-2",
  "row-span-1",
  "row-span-1",
];

export function ArchiveGallery() {
  return (
    <section id="archive" className="bg-background pt-24 md:pt-36 pb-24 md:pb-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="text-center mb-14 md:mb-20">
          <Reveal>
            <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
              — @nakanjani —
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-display text-5xl md:text-7xl lg:text-8xl tracking-wide">
              From The Archive
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 font-editorial italic text-lg md:text-xl text-foreground/70 max-w-xl mx-auto">
              Behind-the-scenes, lifestyle and the community wearing Nakanjani.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-row-dense auto-rows-[180px] md:auto-rows-[240px] gap-3 md:gap-4">
          {IMAGES.map((src, i) => (
            <Reveal key={i} delay={i * 60} className={SPANS[i % SPANS.length]}>
              <Link
                to="/community"
                className="group relative block h-full w-full overflow-hidden bg-muted"
              >
                <img
                  src={src}
                  alt={`Archive ${i + 1}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
                <Instagram
                  size={20}
                  strokeWidth={1}
                  className="absolute inset-0 m-auto text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-14 md:mt-16 text-center">
            <a
              href="https://instagram.com/nakanjani"
              target="_blank"
              rel="noreferrer"
              className="btn-luxe btn-luxe-ghost-hover inline-flex items-center gap-3"
            >
              <Instagram size={14} strokeWidth={1} />
              Follow @nakanjani
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
