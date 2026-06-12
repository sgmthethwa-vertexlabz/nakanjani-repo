import { ShieldCheck, Truck, RotateCcw } from "lucide-react";

const METHODS = ["Ozow", "PayFast", "Yoco", "Visa", "Mastercard", "EFT"];

export function PaymentMethods() {
  return (
    <section className="bg-background border-t hairline">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="grid grid-cols-3 gap-5">
          {[
            { Icon: ShieldCheck, label: "Secure Payments" },
            { Icon: Truck, label: "Nationwide Shipping" },
            { Icon: RotateCcw, label: "Easy Returns" },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex flex-col items-start gap-3">
              <Icon size={22} strokeWidth={1} />
              <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="md:text-right">
          <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-4">
            — Accepted Payment —
          </p>
          <div className="flex flex-wrap md:justify-end gap-2">
            {METHODS.map((m) => (
              <span
                key={m}
                className="font-heading text-[10px] tracking-eyebrow uppercase px-4 py-2 border hairline"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
