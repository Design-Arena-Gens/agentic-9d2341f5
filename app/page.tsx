import { NavBar } from "@/components/NavBar";
import { Hero } from "@/components/Hero";
import { AmbientTicker } from "@/components/AmbientTicker";
import { ExperimentShowcase } from "@/components/ExperimentShowcase";
import { VibesMatrix } from "@/components/VibesMatrix";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <NavBar />
      <main className="flex flex-col gap-8 pb-24">
        <Hero />
        <AmbientTicker />
        <ExperimentShowcase />
        <VibesMatrix />
      </main>
      <ContactFooter />
    </div>
  );
}
