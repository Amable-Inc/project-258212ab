import { Hero } from "@/components/hero";
import { Benefits } from "@/components/benefits";
import { Varieties } from "@/components/varieties";
import { Recipes } from "@/components/recipes";
import { Newsletter } from "@/components/newsletter";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <Hero />
      <Benefits />
      <Varieties />
      <Recipes />
      <Newsletter />
      <Footer />
    </main>
  );
}
