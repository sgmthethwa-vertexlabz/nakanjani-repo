import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import bannerAsset from "@/assets/tee-a8.jpg.asset.json";
const banner = bannerAsset.url;

export function DiscoveryBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (vh - rect.top) / (vh + rect.height);
      setOffset(Math.max(-1, Math.min(1, progress)) * 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-[90vh] min-h-[560px] w-full overflow-hidden text-white"
    >
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.15)` }}
      >
        <img
          src={banner}
          alt="The Collection campaign"
          loading="lazy"
          width={1920}
          height={1080}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      <div className="relative z-10 h-full flex items-end md:items-center">
        <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 pb-16 md:pb-0">
          <div className="max-w-2xl">
            <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase opacity-90">
              Discover
            </p>
            <h2 className="mt-5 font-display text-6xl md:text-8xl lg:text-9xl tracking-wide leading-none">
              The
              <br />
              <span className="font-editorial italic font-light tracking-normal">
                Collection
              </span>
            </h2>
            <p className="mt-7 max-w-md text-base md:text-lg font-light text-white/85 leading-relaxed">
              Explore the world of Nakanjani — a living archive of garments, gestures,
              and quiet artistry.
            </p>
            <div className="mt-10">
              <Link
                to="/collections"
                className="btn-luxe btn-luxe-ghost-hover text-white border-white"
              >
                Discover Collection
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
