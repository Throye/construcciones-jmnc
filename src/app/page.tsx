import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesCatalog } from "@/components/ServicesCatalog";

export default function Home() {
  return (
    <main className="min-h-screen bg-jmnc-white text-jmnc-dark">
      <Navbar />
      <Hero />
      <ServicesCatalog />
    </main>
  );
}