import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/nakanjani/AnnouncementBar";
import { Header } from "@/components/nakanjani/Header";
import { Hero } from "@/components/nakanjani/Hero";
import { HomePills } from "@/components/nakanjani/HomePills";
import { Trilogy } from "@/components/nakanjani/Trilogy";
import { Collections } from "@/components/nakanjani/Collections";
import { BestSellers } from "@/components/nakanjani/BestSellers";
import { TheHouse } from "@/components/nakanjani/TheHouse";
import { Journal } from "@/components/nakanjani/Journal";
import { Footer } from "@/components/nakanjani/Footer";

const URL = "https://nakanjani-atelier.lovable.app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NAKANJANI — South African Luxury Fashion House · Durban" },
      {
        name: "description",
        content:
          "NAKANJANI is a South African luxury fashion house from Durban — heavyweight, hand-finished garments. Shop Standard Core, Mid-Tier Exclusive and Artistry Archive.",
      },
      { property: "og:title", content: "NAKANJANI — South African Luxury Fashion House" },
      {
        property: "og:description",
        content:
          "Shop the trilogy: Standard Core, Mid-Tier Exclusive, Artistry Archive. Born in Durban.",
      },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground antialiased">
      <AnnouncementBar />
      <Header />
      <Hero />
      <HomePills />
      <Trilogy />

      <Collections />
      <BestSellers />
      <TheHouse />
      <Journal />
      <Footer />
    </main>
  );
}
