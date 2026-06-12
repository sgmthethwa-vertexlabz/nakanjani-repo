import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock, Link2 } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { Reveal } from "@/components/nakanjani/Reveal";
import { ARTICLES, getArticle, type Article } from "@/data/journal";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const a = getArticle(params.slug);
    if (!a) throw notFound();
    return { article: a };
  },
  head: ({ loaderData, params }) => {
    const a = loaderData?.article;
    if (!a) return { meta: [{ title: "Journal — NAKANJANI" }] };
    const url = `https://nakanjani-atelier.lovable.app/journal/${params.slug}`;
    return {
      meta: [
        { title: `${a.title} — NAKANJANI Journal` },
        { name: "description", content: a.excerpt },
        { property: "og:title", content: a.title },
        { property: "og:description", content: a.excerpt },
        { property: "og:image", content: a.image },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.excerpt,
            image: a.image,
            author: { "@type": "Organization", name: "NAKANJANI" },
            publisher: { "@type": "Organization", name: "NAKANJANI" },
          }),
        },
      ],
    };
  },
  component: ArticlePage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="py-32 text-center">
        <h1 className="font-display text-4xl">Article not found</h1>
        <Link to="/journal" className="mt-6 inline-block font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1">All Stories →</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="py-32 text-center"><p className="font-editorial italic">{error.message}</p></div>
    </SiteLayout>
  ),
});

function readingTime(body: string[]) {
  const words = body.join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function ArticlePage() {
  const data = Route.useLoaderData() as { article: Article };
  const a = data.article;
  const idx = ARTICLES.findIndex((x) => x.slug === a.slug);
  const prev = idx > 0 ? ARTICLES[idx - 1] : null;
  const next = idx < ARTICLES.length - 1 ? ARTICLES[idx + 1] : null;
  const related = ARTICLES.filter((x) => x.slug !== a.slug && x.category === a.category).slice(0, 3);
  const fallback = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);

  const copyLink = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href);
    toast.success("Link copied");
  };

  return (
    <SiteLayout>
      <article>
        <header className="border-b hairline">
          <div className="mx-auto max-w-3xl px-6 md:px-10 py-16 md:py-24 text-center">
            <Reveal>
              <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">— {a.category} · {a.eyebrow} —</p>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl tracking-wide leading-[1.05]">{a.title}</h1>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-8 flex items-center justify-center gap-5 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
                <span>{a.author}</span><span>·</span><span>{a.date}</span><span>·</span>
                <span className="inline-flex items-center gap-1"><Clock size={12} strokeWidth={1} /> {readingTime(a.body)} min</span>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-muted">
          <img src={a.image} alt={a.title} className="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div className="mx-auto max-w-2xl px-6 md:px-10 py-16 md:py-24">
          <p className="font-editorial italic text-2xl text-foreground/80 leading-relaxed">{a.excerpt}</p>
          <div className="mt-10 space-y-6 text-lg font-light leading-relaxed text-foreground/85">
            {a.body.map((para, i) => <p key={i}>{para}</p>)}
          </div>

          <div className="mt-12 pt-8 border-t hairline flex items-center justify-between">
            <div>
              <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Written by</p>
              <p className="mt-1 font-display text-xl tracking-wide">{a.author}</p>
            </div>
            <div className="flex gap-2">
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(a.title)}`} target="_blank" rel="noreferrer" className="px-4 py-2 border hairline font-heading text-[10px] tracking-eyebrow uppercase hover:bg-foreground hover:text-background hover:border-foreground transition-colors">Tweet</a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`} target="_blank" rel="noreferrer" className="px-4 py-2 border hairline font-heading text-[10px] tracking-eyebrow uppercase hover:bg-foreground hover:text-background hover:border-foreground transition-colors">Share</a>
              <button onClick={copyLink} className="px-4 py-2 border hairline font-heading text-[10px] tracking-eyebrow uppercase hover:bg-foreground hover:text-background hover:border-foreground transition-colors inline-flex items-center gap-2">
                <Link2 size={12} strokeWidth={1} /> Copy
              </button>
            </div>
          </div>
        </div>

        <nav className="border-t hairline">
          <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {prev ? (
              <Link to="/journal/$slug" params={{ slug: prev.slug }} className="group block border hairline p-6 hover:bg-foreground hover:text-background transition-colors">
                <span className="font-heading text-[10px] tracking-eyebrow uppercase opacity-60 inline-flex items-center gap-2"><ArrowLeft size={12} strokeWidth={1} /> Previous</span>
                <p className="mt-3 font-display text-2xl tracking-wide">{prev.title}</p>
              </Link>
            ) : <div />}
            {next ? (
              <Link to="/journal/$slug" params={{ slug: next.slug }} className="group block border hairline p-6 hover:bg-foreground hover:text-background transition-colors md:text-right">
                <span className="font-heading text-[10px] tracking-eyebrow uppercase opacity-60 inline-flex items-center gap-2 md:justify-end">Next <ArrowRight size={12} strokeWidth={1} /></span>
                <p className="mt-3 font-display text-2xl tracking-wide">{next.title}</p>
              </Link>
            ) : <div />}
          </div>
        </nav>

        <section className="border-t hairline">
          <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-16 md:py-24">
            <h2 className="font-display text-3xl md:text-5xl tracking-wide mb-10">Related</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {(related.length ? related : fallback).map((r) => (
                <Link key={r.slug} to="/journal/$slug" params={{ slug: r.slug }} className="group block border hairline">
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img src={r.image} alt={r.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="p-5">
                    <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">{r.category} · {r.date}</p>
                    <h3 className="mt-2 font-display text-2xl tracking-wide">{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </SiteLayout>
  );
}
