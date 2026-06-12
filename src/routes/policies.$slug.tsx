import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/nakanjani/SiteLayout";
import { PageHero } from "@/components/nakanjani/PageHero";

interface Policy {
  title: string;
  eyebrow: string;
  sub: string;
  sections: { h: string; body: string[] }[];
}

const POLICIES: Record<string, Policy> = {
  privacy: {
    title: "Privacy Policy",
    eyebrow: "Legal",
    sub: "How we collect, use and protect your information.",
    sections: [
      { h: "Information We Collect", body: ["We collect information you provide when placing an order, creating an account, or subscribing to The Circle — including name, email, address, and payment details processed by our secure PCI-compliant gateways."] },
      { h: "How We Use It", body: ["To fulfil orders, deliver communications you opt into, and improve the atelier experience. We do not sell your data."] },
      { h: "Your Rights", body: ["You may request access, correction, or deletion of your personal data at any time by emailing hello@nakanjani.co.za."] },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    eyebrow: "Legal",
    sub: "The agreement between you and the house.",
    sections: [
      { h: "Use of Site", body: ["By browsing or purchasing from nakanjani.co.za you agree to these terms. All content, imagery and editorial remain the property of NAKANJANI."] },
      { h: "Orders & Pricing", body: ["All prices are in South African Rand (ZAR) and include VAT. We reserve the right to refuse or cancel an order in cases of suspected fraud or stocking error."] },
      { h: "Limitation of Liability", body: ["To the extent permitted by law, NAKANJANI is not liable for indirect or consequential loss arising from use of the site or products."] },
    ],
  },
  returns: {
    title: "Returns Policy",
    eyebrow: "Service",
    sub: "Our quiet promise — wear it, love it, or send it back.",
    sections: [
      { h: "Eligibility", body: ["Unworn pieces with original tags may be returned within 14 days of delivery for store credit or exchange."] },
      { h: "Archive Pieces", body: ["Numbered Artistry Archive pieces are final sale, due to their limited and hand-finished nature."] },
      { h: "Process", body: ["Email hello@nakanjani.co.za with your order number. We'll arrange collection or provide a return address. Refunds are issued within 5 working days of receipt."] },
      { h: "Shipping Costs", body: ["Return shipping is covered for faulty items. Otherwise it is the responsibility of the customer."] },
    ],
  },
};

export const Route = createFileRoute("/policies/$slug")({
  loader: ({ params }) => {
    const p = POLICIES[params.slug];
    if (!p) throw notFound();
    return { policy: p };
  },
  head: ({ loaderData, params }) => {
    const p = loaderData?.policy;
    const url = `https://nakanjani-atelier.lovable.app/policies/${params.slug}`;
    if (!p) return { meta: [{ title: "Policy — NAKANJANI" }] };
    return {
      meta: [
        { title: `${p.title} — NAKANJANI` },
        { name: "description", content: p.sub },
        { property: "og:title", content: `${p.title} — NAKANJANI` },
        { property: "og:description", content: p.sub },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: PolicyPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="py-32 text-center">
        <h1 className="font-display text-4xl">Policy not found</h1>
        <Link to="/" className="mt-6 inline-block font-heading text-[10px] tracking-eyebrow uppercase border-b hairline pb-1">Home →</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="py-32 text-center"><p className="font-editorial italic">{error.message}</p></div>
    </SiteLayout>
  ),
});

function PolicyPage() {
  const data = Route.useLoaderData() as { policy: Policy };
  const p = data.policy;
  return (
    <SiteLayout>
      <PageHero eyebrow={p.eyebrow} title={p.title} sub={p.sub} />
      <section className="mx-auto max-w-3xl px-6 md:px-10 py-16 md:py-24 space-y-12">
        {p.sections.map((s) => (
          <div key={s.h}>
            <h2 className="font-display text-2xl md:text-3xl tracking-wide">{s.h}</h2>
            {s.body.map((line, i) => (
              <p key={i} className="mt-4 text-foreground/80 font-light leading-relaxed">{line}</p>
            ))}
          </div>
        ))}
        <div className="pt-8 border-t hairline">
          <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">Questions? <Link to="/contact" className="border-b hairline hover:opacity-60">Contact the atelier</Link></p>
        </div>
      </section>
    </SiteLayout>
  );
}
