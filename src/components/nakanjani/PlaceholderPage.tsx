import { Link } from "@tanstack/react-router";
import { AnnouncementBar } from "./AnnouncementBar";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Reveal } from "./Reveal";

export function PlaceholderPage({
  eyebrow,
  title,
  description,
  body,
}: {
  eyebrow: string;
  title: string;
  description: string;
  body?: React.ReactNode;
}) {
  return (
    <main className="bg-background text-foreground antialiased min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      <section className="flex-1 flex items-center justify-center px-6 pt-40 pb-32">
        <div className="max-w-2xl text-center">
          <Reveal>
            <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase text-muted-foreground">
              — {eyebrow} —
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 font-display text-5xl md:text-7xl tracking-wide leading-none">
              {title}
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-7 font-editorial italic text-lg md:text-xl text-foreground/70">
              {description}
            </p>
          </Reveal>
          {body && (
            <Reveal delay={320}>
              <div className="mt-10">{body}</div>
            </Reveal>
          )}
          <Reveal delay={400}>
            <div className="mt-12">
              <Link
                to="/"
                className="font-heading text-[10px] tracking-eyebrow uppercase inline-flex items-center gap-3 border-b hairline pb-2 hover:opacity-60 transition-opacity"
              >
                ← Return to Atelier
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      <Footer />
    </main>
  );
}
