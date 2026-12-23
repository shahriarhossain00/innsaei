import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/homepage/HeroSection";
import BrandIntroduction from "@/components/homepage/BrandIntroduction";

export default function Home() {
  return (
    <main className="relative flex-1">
      <Navbar />
      <HeroSection />
      <BrandIntroduction />
    </main>
  );
}
