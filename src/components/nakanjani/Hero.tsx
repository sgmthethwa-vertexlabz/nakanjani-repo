import { Link } from "@tanstack/react-router";
import { HeroSlideshow } from "./HeroSlideshow";

export function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden text-white">
      {/* Animated t-shirt slideshow */}
      <HeroSlideshow />

      {/* Overlays for text legibility */}
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />


      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <p
          className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase opacity-90 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          — Luxury Fashion House —
        </p>

        <h1
          className="mt-7 md:mt-10 font-display text-[2.65rem] leading-[0.95] sm:text-6xl md:text-[7rem] lg:text-[9rem] tracking-[0.02em] animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          EMBRACE YOUR
          <br />
          <span className="font-editorial italic font-light tracking-normal">
            uniqueness
          </span>
        </h1>

        <div
          className="mt-7 md:mt-10 flex flex-col items-center gap-3 animate-fade-up"
          style={{ animationDelay: "0.65s" }}
        >
          <span className="font-heading text-[10px] tracking-eyebrow uppercase border border-white/50 px-3 py-1.5">
            New Collection Available
          </span>
          <p className="font-editorial italic text-base md:text-lg text-white/85">
            Winter 2026 Release
          </p>
        </div>

        <p
          className="mt-7 md:mt-8 max-w-xl text-sm md:text-base font-light text-white/85 leading-relaxed animate-fade-up"
          style={{ animationDelay: "0.8s" }}
        >
          Crafted at the intersection of fashion, culture, and artistic expression.
        </p>

        <div
          className="mt-10 md:mt-14 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 animate-fade-up w-full max-w-md sm:max-w-none"
          style={{ animationDelay: "0.95s" }}
        >
          <Link to="/collections" className="btn-luxe-solid btn-luxe-solid-hover bg-white text-black border-white hover:!bg-transparent hover:!text-white">
            Explore Collections
          </Link>
          <Link to="/about" className="btn-luxe btn-luxe-ghost-hover text-white">
            Discover The Story
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-[10px] font-heading tracking-eyebrow uppercase opacity-80">
        <span>Scroll</span>
        <span className="block h-10 w-px bg-white/60" />
      </div>
    </section>
  );
}
