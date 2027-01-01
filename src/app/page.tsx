import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { QuoteCatalogSection } from "@/components/QuoteCatalogSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-jmnc-white text-jmnc-dark">
      <Navbar />
      <Hero />
      <QuoteCatalogSection />
    </main>
  );
}