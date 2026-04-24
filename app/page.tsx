import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { SplitSection } from "@/components/sections/SplitSection";
import { ExpertTeam } from "@/components/sections/ExpertTeam";
import { BentoGrid } from "@/components/sections/BentoGrid";
import { FAQ, ContactCTA } from "@/components/sections/FAQ";
import { AdminPanel } from "@/components/AdminPanel";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-saki-dark)]">
      <Navbar />
      <Hero />
      <SplitSection />
      <ExpertTeam />
      <BentoGrid />
      <FAQ />
      <ContactCTA />
      <Footer />
      <AdminPanel />
    </main>
  );
}
