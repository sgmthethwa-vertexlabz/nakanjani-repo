import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { X, Search } from "lucide-react";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) setTimeout(() => ref.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] bg-background/98 backdrop-blur-sm flex flex-col">
      <div className="flex items-center justify-between px-5 md:px-10 h-16 md:h-20 border-b hairline">
        <span className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
          Search the atelier
        </span>
        <button aria-label="Close search" onClick={onClose} className="h-10 w-10 -mr-2 flex items-center justify-center hover:opacity-60 transition-opacity">
          <X size={22} strokeWidth={1} />
        </button>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!q.trim()) return;
          onClose();
          navigate({ to: "/search", search: { q } });
        }}
        className="flex-1 flex items-start justify-center px-6 pt-24 md:pt-40"
      >
        <div className="w-full max-w-3xl">
          <div className="flex items-center gap-4 border-b border-foreground pb-4">
            <Search size={22} strokeWidth={1} />
            <input
              ref={ref}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, collections, journal…"
              className="flex-1 bg-transparent outline-none font-display text-2xl md:text-4xl tracking-wide placeholder:text-foreground/30"
            />
          </div>
          <p className="mt-6 font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground">
            Press enter to search
          </p>
          <div className="mt-12">
            <p className="font-heading text-[10px] tracking-eyebrow uppercase text-muted-foreground mb-4">
              — Popular —
            </p>
            <div className="flex flex-wrap gap-2">
              {["Archive", "Hoodie", "Best Sellers", "Uthando", "Limited Edition"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate({ to: "/search", search: { q: s } });
                  }}
                  className="font-heading text-[10px] tracking-eyebrow uppercase px-4 py-2 border hairline rounded-full hover:bg-foreground hover:text-background hover:border-foreground transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
