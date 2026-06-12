import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  sub,
  align = "center",
  compact = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
  compact?: boolean;
}) {
  const a = align === "center" ? "text-center mx-auto" : "text-left";
  const padding = compact ? "py-8 md:py-12" : "py-20 md:py-32";
  const titleSize = compact
    ? "mt-3 font-display text-3xl md:text-5xl lg:text-6xl tracking-wide leading-none"
    : "mt-6 font-display text-5xl md:text-7xl lg:text-8xl tracking-wide leading-none";
  const subSize = compact
    ? "mt-3 font-editorial italic text-base md:text-lg text-foreground/70"
    : "mt-7 font-editorial italic text-lg md:text-xl text-foreground/70";
  return (
    <section className="border-b hairline">
      <div className={`mx-auto max-w-[1600px] px-6 md:px-10 ${padding} ${a} max-w-3xl`}>
        <Reveal>
          <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
            — {eyebrow} —
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h1 className={titleSize}>{title}</h1>
        </Reveal>
        {sub && (
          <Reveal delay={220}>
            <p className={subSize}>{sub}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
