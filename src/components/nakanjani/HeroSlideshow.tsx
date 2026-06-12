import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import h1 from "@/assets/hero-1.jpg.asset.json";
import h4 from "@/assets/hero-4.png.asset.json";
import h6 from "@/assets/hero-6.png.asset.json";
import h7 from "@/assets/hero-7.png.asset.json";
import h9 from "@/assets/hero-9.png.asset.json";
import h10 from "@/assets/hero-10.png.asset.json";
import h13 from "@/assets/hero-13.png.asset.json";
import h14 from "@/assets/hero-14.png.asset.json";
import h18 from "@/assets/hero-18.png.asset.json";
import h20 from "@/assets/hero-20.png.asset.json";

const SLIDES: { url: string; alt: string }[] = [
  { url: h1.url, alt: "NAKANJANI Ivikela Mbuso Tee — black graphic with hand-drawn motifs" },
  { url: h4.url, alt: "NAKANJANI white tee with vivid crowned figures graphic" },
  { url: h7.url, alt: "NAKANJANI black tee — '7 Figure Dreams' editorial graphic" },
  { url: h18.url, alt: "NAKANJANI white tee with monochrome portrait graphic" },
  { url: h10.url, alt: "NAKANJANI white tee — 'Today's Tragedy' editorial typography" },
  { url: h13.url, alt: "NAKANJANI white tee — Certified Lover Boy floral graphic" },
  { url: h6.url, alt: "NAKANJANI white tee — Umsebenzi album cover graphic" },
  { url: h9.url, alt: "NAKANJANI white tee — Made With Love editorial print" },
  { url: h14.url, alt: "NAKANJANI white tee flat-lay with crowned figures graphic" },
  { url: h20.url, alt: "NAKANJANI black tee — 'Only Thing Worth Chasing Is A Dream'" },
];

const DURATION = 3800;

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const pauseRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (!pauseRef.current) setIndex((i) => (i + 1) % SLIDES.length);
    }, DURATION);
    return () => clearInterval(id);
  }, []);

  const go = (dir: number) => {
    pauseRef.current = true;
    setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length);
    window.setTimeout(() => (pauseRef.current = false), 6000);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#ededeb]"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {SLIDES.map((s, i) => {
        const active = i === index;
        return (
          <div
            key={s.url}
            className="absolute inset-0 transition-opacity duration-[1600ms] ease-[cubic-bezier(0.22,0.61,0.36,1)]"
            style={{ opacity: active ? 1 : 0 }}
            aria-hidden={!active}
          >
            <img
              src={s.url}
              alt={s.alt}
              loading={i === 0 ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-contain object-center"
              style={{
                transform: active ? "scale(1.05)" : "scale(1)",
                transition: "transform 7000ms cubic-bezier(0.22,0.61,0.36,1)",
              }}
            />
          </div>
        );
      })}

      {/* Arrow controls */}
      <button
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full bg-white/80 hover:bg-white text-black transition-all duration-500 hover:scale-105"
      >
        <ChevronLeft strokeWidth={1} size={20} />
      </button>
      <button
        aria-label="Next slide"
        onClick={() => go(1)}
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full bg-white/80 hover:bg-white text-black transition-all duration-500 hover:scale-105"
      >
        <ChevronRight strokeWidth={1} size={20} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-20 md:bottom-24 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => {
              pauseRef.current = true;
              setIndex(i);
              window.setTimeout(() => (pauseRef.current = false), 6000);
            }}
            className="block h-px transition-all duration-700"
            style={{
              width: i === index ? 28 : 12,
              backgroundColor:
                i === index ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.4)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
