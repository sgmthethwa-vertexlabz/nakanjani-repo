import core from "@/assets/tee-a2.png.asset.json";
import mid from "@/assets/tee-a4.jpg.asset.json";
import archive from "@/assets/tee-a6.jpg.asset.json";

export interface CollectionDef {
  slug: "standard-core" | "mid-tier-exclusive" | "artistry-archive";
  n: string;
  title: string;
  sub: string;
  desc: string;
  longStory: string;
  priceRange: string;
  image: string;
  purpose: string;
  philosophy: string;
  signatures: string[];
}

export const COLLECTIONS: CollectionDef[] = [
  {
    slug: "standard-core",
    n: "01",
    title: "Standard Core",
    sub: "The Everyday Essentials",
    desc: "Foundational pieces refined to a whisper.",
    longStory:
      "Standard Core is the quiet vocabulary of a considered wardrobe. Pieces built to be worn daily, washed often, and held for years. No seasonal turnover — only continuous refinement.",
    priceRange: "R399 — R899",
    image: core.url,
    purpose:
      "The first language of the house. A foundation that earns its place through repetition, never spectacle.",
    philosophy:
      "Garments designed to disappear into the day and reappear, again and again, as the most considered thing on the body.",
    signatures: [
      "Heavyweight South African cotton",
      "Garment-washed for softness",
      "Boxy, unisex cut",
      "Always in production",
    ],
  },
  {
    slug: "mid-tier-exclusive",
    n: "02",
    title: "Mid-Tier Exclusive",
    sub: "The Considered Edit",
    desc: "Limited tailoring and outerwear, produced in small runs.",
    longStory:
      "Mid-Tier Exclusive is where craft begins to speak louder. Small-batch production, weighted fabrics, and the slow geometry of garments designed to be lived in.",
    priceRange: "R1,200 — R3,500",
    image: mid.url,
    purpose:
      "The second register — pieces that carry a season's weight without ever belonging to one.",
    philosophy:
      "Small-batch tailoring shaped by hand at the seam. Patience over volume. Weight over noise.",
    signatures: [
      "Limited production runs",
      "Hand-finished detailing",
      "Premium loop-back fleece & twill",
      "Numbered interior labels",
    ],
  },
  {
    slug: "artistry-archive",
    n: "03",
    title: "Artistry Archive",
    sub: "The Couture Object",
    desc: "Singular, hand-finished pieces. Numbered, archived, rarely repeated.",
    longStory:
      "Artistry Archive is the house at its highest register. Each release is numbered, signed, and archived. These are not garments — they are objects.",
    priceRange: "R4,000 — R15,000+",
    image: archive.url,
    purpose:
      "The third movement — singular objects intended for collection, conversation, and inheritance.",
    philosophy:
      "Each piece is conceived as an artefact: drawn slowly, finished by hand, signed, and archived to its number.",
    signatures: [
      "Numbered, signed editions",
      "Hand-finished in Durban",
      "Oxidised pigment & foil print",
      "Sold once, archived forever",
    ],
  },
];

export function getCollection(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}
