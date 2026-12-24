import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/homepage/HeroSection";
import BrandIntroduction from "@/components/homepage/BrandIntroduction";
import ClinicalProof from "@/components/homepage/ClinicalProof";
import MostLovedProducts from "@/components/homepage/MostLovedProducts";
import SkinConcerns from "@/components/homepage/SkinConcerns";
import GlowStories from "@/components/homepage/GlowStories";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <main className="relative flex-1">
        <Navbar />
        <HeroSection />
        <BrandIntroduction />
        <ClinicalProof />
        <MostLovedProducts />
        <SkinConcerns />
        <GlowStories />
      </main>

      <Footer />
    </>
  );
}
