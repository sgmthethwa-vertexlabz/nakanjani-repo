export interface FaqCategory {
  category: string;
  items: { q: string; a: string }[];
}

export const FAQ: FaqCategory[] = [
  {
    category: "Orders",
    items: [
      { q: "How do I place an order?", a: "Add pieces to your bag and proceed to checkout. You can check out as a guest or sign in to The Circle." },
      { q: "Can I edit my order after placing it?", a: "Orders can be edited within two hours of placement. Email hello@nakanjani.co.za with your order number." },
      { q: "Will my piece be restocked?", a: "Standard Core is always available. Mid-Tier and Archive pieces are typically not repeated." },
    ],
  },
  {
    category: "Shipping",
    items: [
      { q: "Where do you ship?", a: "We ship nationwide across South Africa. International shipping is available on request." },
      { q: "How long does delivery take?", a: "Major centres: 2–4 working days. Regional: 4–7 working days." },
      { q: "Is delivery free?", a: "Yes, on all orders over R1,000 within South Africa." },
    ],
  },
  {
    category: "Returns",
    items: [
      { q: "What is your returns policy?", a: "Unworn pieces with original tags may be returned within 14 days for store credit or exchange." },
      { q: "Are archive pieces returnable?", a: "Numbered archive pieces are final sale, due to their limited nature." },
      { q: "Who pays return shipping?", a: "Return shipping is covered for faulty items. Otherwise it is the responsibility of the customer." },
    ],
  },
  {
    category: "Payments",
    items: [
      { q: "What payment methods do you accept?", a: "Visa, Mastercard, EFT, Ozow, PayFast and Yoco." },
      { q: "Is checkout secure?", a: "All payments are processed over TLS via PCI-compliant gateways." },
      { q: "Do you offer payment plans?", a: "Selected archive pieces are eligible for split payment via PayFast Pay-in-3." },
    ],
  },
  {
    category: "Sizing",
    items: [
      { q: "How does NAKANJANI fit?", a: "Most pieces are cut relaxed. We recommend taking your usual size for a boxy fit, or sizing down for a closer cut." },
      { q: "Do you offer a size guide?", a: "Yes — every product page lists detailed measurements." },
      { q: "Can I get help choosing a size?", a: "Email hello@nakanjani.co.za with your measurements and we will personally recommend." },
    ],
  },
  {
    category: "Account Support",
    items: [
      { q: "How do I reset my password?", a: "From the account page, select Forgot Password and follow the email link." },
      { q: "How do I update my address?", a: "Sign in, open your account, and update under Saved Addresses." },
      { q: "How do I delete my account?", a: "Email hello@nakanjani.co.za and we will action within 48 hours." },
    ],
  },
];
