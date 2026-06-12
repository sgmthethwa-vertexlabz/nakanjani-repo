import type { ReactNode } from "react";
import { AnnouncementBar } from "./AnnouncementBar";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteLayout({ children, padTop = true }: { children: ReactNode; padTop?: boolean }) {
  return (
    <main className="bg-background text-foreground antialiased min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      <div className={padTop ? "pt-[6.25rem] md:pt-[7.25rem] flex-1" : "flex-1"}>{children}</div>
      <Footer />
    </main>
  );
}
