import { useEffect, useState } from "react";

const MESSAGES = [
  "Free Nationwide Delivery on Orders Over R1,000",
  "Secure Checkout · Ozow · PayFast · Yoco",
  "Easy Returns Within 14 Days",
  "Nationwide Shipping Across South Africa",
];

export function AnnouncementBar() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % MESSAGES.length), 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-[60] bg-foreground text-background">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 h-9 flex items-center justify-center overflow-hidden">
        <p
          key={i}
          className="font-heading text-[10px] tracking-eyebrow uppercase animate-fade-up whitespace-nowrap text-center"
        >
          {MESSAGES[i]}
        </p>
      </div>
    </div>
  );
}
