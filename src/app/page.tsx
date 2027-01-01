import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { QuoteCatalogSection } from "@/components/QuoteCatalogSection";
import { PortfolioSection } from "@/components/PortfolioSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-jmnc-white text-jmnc-dark">
      <Navbar />
      <Hero />
      <QuoteCatalogSection />
      <PortfolioSection />
    </main>
  );
}