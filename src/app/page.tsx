import { AnnounceBar } from "@/components/AnnounceBar";
import { Events } from "@/components/Events";
import { Footer } from "@/components/Footer";
import { HelpTiles } from "@/components/HelpTiles";
import { Hero } from "@/components/Hero";
import { IntroStats } from "@/components/IntroStats";
import { LocalService } from "@/components/LocalService";
import { Reviews } from "@/components/Reviews";
import { StickyNav } from "@/components/StickyNav";
import { Team } from "@/components/Team";
import { Visit } from "@/components/Visit";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-cream focus:px-4 focus:py-2 focus:text-char"
      >
        Skip to content
      </a>
      <AnnounceBar />
      <StickyNav />
      <main id="main">
        <Hero />
        <IntroStats />
        <Team />
        <HelpTiles />
        <LocalService />
        <Events />
        <Reviews />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
