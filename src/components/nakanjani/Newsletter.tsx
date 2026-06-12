import { useState } from "react";
import { toast } from "sonner";
import { Reveal } from "./Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="bg-foreground text-background py-28 md:py-40">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <Reveal>
          <p className="font-heading text-[10px] md:text-xs tracking-eyebrow uppercase opacity-70">
            — Membership —
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mt-7 font-display text-5xl md:text-7xl lg:text-8xl tracking-wide leading-none">
            JOIN THE
            <br />
            <span className="font-editorial italic font-light tracking-normal">
              circle
            </span>
          </h2>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-10 space-y-2 font-editorial italic text-lg md:text-xl opacity-85">
            <p>Private releases.</p>
            <p>Early access to Archive drops.</p>
            <p>First notice when a piece returns.</p>
          </div>
        </Reveal>

        <Reveal delay={360}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.includes("@")) {
                toast.error("Enter a valid email");
                return;
              }
              setDone(true);
              setEmail("");
              toast.success("Welcome to The Circle", {
                description: "You'll be the first to receive house dispatches.",
              });
            }}
            className="mt-12 flex flex-col sm:flex-row items-stretch gap-4 sm:gap-0 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email address"
              className="flex-1 bg-transparent border-b border-background/40 focus:border-background outline-none px-1 py-4 text-sm font-light placeholder:text-background/50 transition-colors"
            />
            <button
              type="submit"
              className="font-heading text-xs tracking-eyebrow uppercase py-4 sm:pl-6 sm:pr-1 text-left sm:text-right border-b border-background/40 hover:border-background transition-colors"
            >
              {done ? "Welcome →" : "Request Access →"}
            </button>
          </form>
        </Reveal>

        <Reveal delay={480}>
          <p className="mt-8 font-heading text-[10px] tracking-eyebrow uppercase opacity-50">
            By joining you agree to our privacy terms. Unsubscribe at any time.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
