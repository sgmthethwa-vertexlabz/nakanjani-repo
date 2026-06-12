import t1 from "@/assets/tee-a1.png.asset.json";
import t2 from "@/assets/tee-a2.png.asset.json";
import t3 from "@/assets/tee-a3.jpg.asset.json";
import t4 from "@/assets/tee-a4.jpg.asset.json";
import t5 from "@/assets/tee-a5.jpg.asset.json";
import t6 from "@/assets/tee-a6.jpg.asset.json";
import t7 from "@/assets/tee-a7.jpg.asset.json";
import t8 from "@/assets/tee-a8.jpg.asset.json";
import t9 from "@/assets/tee-a9.jpg.asset.json";
import t10 from "@/assets/tee-a10.jpg.asset.json";

export type Tier = "core" | "mid" | "archive";
export type Category = "tee" | "hoodie" | "crewneck" | "overshirt";

export interface Product {
  slug: string;
  name: string;
  price: number; // ZAR
  tier: Tier;
  collectionSlug: "standard-core" | "mid-tier-exclusive" | "artistry-archive";
  category: Category;
  edition?: string;
  stockNote?: string;
  tags: string[];
  sizes: string[];
  images: string[];
  story: string;
  description: string;
  specs: { label: string; value: string }[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isLimited?: boolean;
}

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export const PRODUCTS: Product[] = [
  {
    slug: "uthando-akuyona-tee",
    name: "Uthando Akuyona Tee",
    price: 899,
    tier: "core",
    collectionSlug: "standard-core",
    category: "tee",
    stockNote: "Best Seller",
    tags: ["new", "best-seller", "tee"],
    sizes: SIZES,
    images: [t1.url, t2.url, t3.url],
    story:
      "Drawn from the Zulu phrase Uthando Akuyona — love is not blind. A meditation on devotion rendered in heavyweight cotton.",
    description:
      "A heavyweight 280gsm cotton tee with dropped shoulders and a relaxed cut. Printed with our archive narrative in Durban.",
    specs: [
      { label: "Material", value: "100% Cotton, 280gsm" },
      { label: "Fit", value: "Relaxed / Boxy" },
      { label: "Origin", value: "Made in Durban" },
      { label: "Care", value: "Cold wash · Tumble dry low" },
    ],
    isNew: true,
    isBestSeller: true,
  },
  {
    slug: "isiqalo-hoodie",
    name: "Isiqalo Hoodie",
    price: 1899,
    tier: "mid",
    collectionSlug: "mid-tier-exclusive",
    category: "hoodie",
    stockNote: "Limited Edition",
    tags: ["hoodie", "limited"],
    sizes: SIZES,
    images: [t4.url, t5.url, t1.url],
    story: "Isiqalo — the beginning. A premium hoodie marking our second chapter.",
    description:
      "Brushed-loop fleece interior, garment-dyed exterior, ribbed cuffs and waistband. Constructed for everyday quiet luxury.",
    specs: [
      { label: "Material", value: "450gsm Brushed Cotton Fleece" },
      { label: "Fit", value: "Oversized" },
      { label: "Origin", value: "Made in Cape Town" },
      { label: "Care", value: "Cold wash · Hang dry" },
    ],
    isLimited: true,
  },
  {
    slug: "indoda-crewneck",
    name: "Indoda Crewneck",
    price: 1299,
    tier: "mid",
    collectionSlug: "mid-tier-exclusive",
    category: "crewneck",
    stockNote: "Edition 12 / 50",
    tags: ["crewneck", "limited"],
    sizes: SIZES,
    images: [t6.url, t7.url, t8.url],
    story: "Indoda — the man. A study in stillness and presence.",
    description:
      "Numbered edition of 50. Heavyweight crewneck with our signature interior label and editorial print.",
    specs: [
      { label: "Material", value: "380gsm Looped Terry" },
      { label: "Fit", value: "Regular" },
      { label: "Origin", value: "Made in Johannesburg" },
      { label: "Care", value: "Cold wash · Hang dry" },
    ],
    isLimited: true,
  },
  {
    slug: "ubuntu-overshirt",
    name: "Ubuntu Overshirt",
    price: 2499,
    tier: "mid",
    collectionSlug: "mid-tier-exclusive",
    category: "overshirt",
    stockNote: "Archive Release",
    tags: ["overshirt", "archive"],
    sizes: SIZES,
    images: [t9.url, t10.url, t6.url],
    story: "Ubuntu — I am because we are. A garment built for connection.",
    description:
      "Boxy overshirt in heavyweight twill. Chest pockets, horn buttons, mother-of-pearl interior accents.",
    specs: [
      { label: "Material", value: "12oz Cotton Twill" },
      { label: "Fit", value: "Boxy Outerwear Cut" },
      { label: "Origin", value: "Made in Durban" },
      { label: "Care", value: "Dry clean recommended" },
    ],
    isBestSeller: true,
  },
  {
    slug: "ivikela-mbuso-archive-tee",
    name: "Ivikela Mbuso Tee",
    price: 1499,
    tier: "archive",
    collectionSlug: "artistry-archive",
    category: "tee",
    edition: "Archive / N°01",
    stockNote: "Only 7 Remaining",
    tags: ["archive", "limited", "tee"],
    sizes: SIZES,
    images: [t3.url, t1.url, t5.url],
    story: "The first archive release. A protector's mark, printed in oxidised pigment.",
    description: "Hand-finished archive tee. Numbered, signed, archived.",
    specs: [
      { label: "Material", value: "320gsm Combed Cotton" },
      { label: "Edition", value: "Numbered / 25" },
      { label: "Origin", value: "Hand-finished, Durban" },
      { label: "Care", value: "Cold hand wash only" },
    ],
    isLimited: true,
  },
  {
    slug: "tony-dayimane-archive-tee",
    name: "Tony Dayimane Tee",
    price: 1899,
    tier: "archive",
    collectionSlug: "artistry-archive",
    category: "tee",
    edition: "Archive / N°02",
    stockNote: "Limited Edition",
    tags: ["archive", "limited", "tee"],
    sizes: SIZES,
    images: [t5.url, t7.url, t2.url],
    story: "An ode to the diamond. Cut clarity, cut quietly.",
    description: "Archive edition tee in heavyweight cotton with foil-set print.",
    specs: [
      { label: "Material", value: "320gsm Combed Cotton" },
      { label: "Edition", value: "Numbered / 40" },
      { label: "Origin", value: "Made in Durban" },
      { label: "Care", value: "Cold wash · Inside out" },
    ],
    isLimited: true,
  },
  {
    slug: "lemon-pepper-archive-tee",
    name: "Lemon Pepper Tee",
    price: 1299,
    tier: "archive",
    collectionSlug: "artistry-archive",
    category: "tee",
    edition: "Archive / N°03",
    stockNote: "Edition 12 / 50",
    tags: ["archive", "limited", "tee"],
    sizes: SIZES,
    images: [t7.url, t8.url, t10.url],
    story: "A taste memory. A late-night ritual translated to garment.",
    description: "Edition of 50. Discharge-printed cotton tee.",
    specs: [
      { label: "Material", value: "300gsm Cotton" },
      { label: "Edition", value: "Numbered / 50" },
      { label: "Origin", value: "Made in Durban" },
      { label: "Care", value: "Cold wash" },
    ],
    isLimited: true,
  },
  {
    slug: "business-as-usual-archive-tee",
    name: "Business As Usual Tee",
    price: 2499,
    tier: "archive",
    collectionSlug: "artistry-archive",
    category: "tee",
    edition: "Archive / N°04",
    stockNote: "Archive Release",
    tags: ["archive", "tee"],
    sizes: SIZES,
    images: [t10.url, t9.url, t4.url],
    story: "A statement of intent. Continued composure under pressure.",
    description: "Heavyweight archive tee. Hand-numbered, archived.",
    specs: [
      { label: "Material", value: "320gsm Combed Cotton" },
      { label: "Edition", value: "Numbered / 30" },
      { label: "Origin", value: "Hand-finished, Durban" },
      { label: "Care", value: "Cold hand wash only" },
    ],
    isLimited: true,
  },
  {
    slug: "core-essential-tee",
    name: "Core Essential Tee",
    price: 499,
    tier: "core",
    collectionSlug: "standard-core",
    category: "tee",
    stockNote: "Always Available",
    tags: ["core", "tee", "new"],
    sizes: SIZES,
    images: [t2.url, t6.url, t9.url],
    story: "The foundation. Quietly perfect, infinitely repeatable.",
    description: "Our everyday cotton tee. Garment-washed for softness.",
    specs: [
      { label: "Material", value: "220gsm Combed Cotton" },
      { label: "Fit", value: "Regular" },
      { label: "Origin", value: "Made in South Africa" },
      { label: "Care", value: "Machine wash cold" },
    ],
    isNew: true,
  },
  {
    slug: "core-heavyweight-hoodie",
    name: "Core Heavyweight Hoodie",
    price: 899,
    tier: "core",
    collectionSlug: "standard-core",
    category: "hoodie",
    stockNote: "Always Available",
    tags: ["core", "hoodie"],
    sizes: SIZES,
    images: [t8.url, t4.url, t1.url],
    story: "The everyday hoodie. Engineered to outlast trends.",
    description: "Brushed fleece interior with a relaxed silhouette.",
    specs: [
      { label: "Material", value: "400gsm Cotton Fleece" },
      { label: "Fit", value: "Regular" },
      { label: "Origin", value: "Made in South Africa" },
      { label: "Care", value: "Machine wash cold" },
    ],
  },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function relatedProducts(p: Product, n = 4) {
  return PRODUCTS.filter((x) => x.slug !== p.slug && x.collectionSlug === p.collectionSlug).slice(0, n);
}

export function formatZAR(n: number) {
  return "R" + n.toLocaleString("en-ZA");
}
