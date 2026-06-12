import { Link } from "@tanstack/react-router";

const PILLS = [
  { label: "New Arrivals", to: "/shop/new-arrivals" as const },
  { label: "Best Sellers", to: "/shop/best-sellers" as const },
  { label: "Standard Core", to: "/collections/standard-core" as const },
  { label: "Mid-Tier Exclusive", to: "/collections/mid-tier-exclusive" as const },
  { label: "Artistry Archive", to: "/collections/artistry-archive" as const },
  { label: "Collections", to: "/collections" as const },
  { label: "Journal", to: "/journal" as const },
];

export function HomePills() {
  return (
    <section className="bg-background border-b hairline sticky top-[6.25rem] md:top-[7.25rem] z-20 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-5 md:py-6">
        <div className="no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 overflow-x-auto">
          <div className="flex items-center gap-2 md:gap-3 min-w-max">
            {PILLS.map((pill) => (
              <Link
                key={pill.label}
                to={pill.to}
                activeProps={{ className: "bg-foreground text-background border-foreground" }}
                className="font-heading text-[10px] tracking-eyebrow uppercase px-5 py-3 border hairline rounded-full hover:bg-foreground hover:text-background hover:border-foreground transition-colors duration-500"
              >
                {pill.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
