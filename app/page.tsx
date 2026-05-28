import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExperienceSection from "@/components/ExperienceSection";
import ProductShowcase from "@/components/ProductShowcase";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="bg-[#F8F5F0] text-[#1D1D1D] overflow-hidden">
      <Navbar />

      <Hero />

      <ExperienceSection />

      <ProductShowcase />

      <Footer />
    </main>
  );
}