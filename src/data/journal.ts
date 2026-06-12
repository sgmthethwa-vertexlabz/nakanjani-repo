import j1 from "@/assets/tee-a3.jpg.asset.json";
import j2 from "@/assets/tee-a5.jpg.asset.json";
import j3 from "@/assets/tee-a7.jpg.asset.json";
import j4 from "@/assets/tee-a8.jpg.asset.json";

export interface Article {
  slug: string;
  category: "Story" | "Drops" | "Culture" | "Craft";
  eyebrow: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  body: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: "uthando-akuyona",
    category: "Story",
    eyebrow: "Editorial · N°01",
    title: "The Story Behind UTHANDO AKUYONA",
    excerpt:
      "How a Zulu proverb on devotion became the first archive release of NAKANJANI.",
    author: "Sibongile Ndlovu",
    date: "May 2026",
    image: j1.url,
    body: [
      "Uthando Akuyona — love is not blind. The phrase arrived before the garment did.",
      "We sat with it for months. What does it mean to be devoted and discerning at once? The answer became a tee — heavyweight, slow-made, printed in oxidised pigment.",
      "Every piece in the first run carries this question. It is the line we returned to in every fitting, every wash test, every fold.",
      "This is what an archive looks like when it begins.",
    ],
  },
  {
    slug: "archive-drop-01",
    category: "Drops",
    eyebrow: "Release · N°01",
    title: "Archive Drop #01",
    excerpt:
      "Notes from the first archive release — production, ceremony, and limited numbers.",
    author: "The Atelier",
    date: "April 2026",
    image: j2.url,
    body: [
      "The first archive drop was twenty-five pieces. Each one numbered by hand.",
      "We released them in person, in Durban, at a single evening event. No marketing campaign, no countdown.",
      "What remained sold out within seventy-two hours. We will not repeat this run.",
    ],
  },
  {
    slug: "why-zulu-narratives",
    category: "Culture",
    eyebrow: "Notes · N°02",
    title: "Why We Use Zulu Narratives",
    excerpt:
      "Language is a fabric. We weave isiZulu into every garment because it is who we are.",
    author: "Mandla Khumalo",
    date: "March 2026",
    image: j3.url,
    body: [
      "isiZulu is not a flourish on a hangtag. It is the structure of how we think about the work.",
      "A garment named Indoda is not borrowing a word. It is borrowing a posture, a weight, a quiet way of being present.",
      "Luxury, here, means making the language permanent on the body.",
    ],
  },
  {
    slug: "south-african-luxury",
    category: "Culture",
    eyebrow: "Essay · N°03",
    title: "South African Luxury Fashion",
    excerpt:
      "What does luxury mean when the centre of the conversation moves to Durban?",
    author: "The Atelier",
    date: "February 2026",
    image: j4.url,
    body: [
      "Luxury has been imported for too long. The mills, the houses, the references — all elsewhere.",
      "We are not against the European archive. We are building one beside it.",
      "South African luxury is not derivative. It is the next chapter, written in heavyweight cotton.",
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}
