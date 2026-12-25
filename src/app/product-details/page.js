import MostLovedProducts from "@/components/homepage/MostLovedProducts";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import BrandPartners from "@/components/product-details/BrandPartners";
import FrequentQuestions from "@/components/product-details/FrequentQuestions";
import InsideFormula from "@/components/product-details/InsideFormula";
import ProductDetailsHero from "@/components/product-details/ProductDetailsHero";
import ThoughtfulCare from "@/components/product-details/ThoughtfulCare";

export default function ProductDetailsPage() {
  return (
    <>
      <main className="relative flex-1 bg-[#FBFFF6]">
        <Navbar />
        <ProductDetailsHero />
        <InsideFormula />
        <div className="soft-glow">
          <BrandPartners />
          <ThoughtfulCare />
        </div>
        <MostLovedProducts className="bg-transparent" />
        <FrequentQuestions />
      </main>

      <Footer />
    </>
  );
}
