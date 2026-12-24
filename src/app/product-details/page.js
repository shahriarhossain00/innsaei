import Navbar from "@/components/layout/Navbar";
import ProductDetailsHero from "@/components/product-details/ProductDetailsHero";
import InsideFormula from "@/components/product-details/InsideFormula";
import BrandPartners from "@/components/product-details/BrandPartners";
export default function ProductDetailsPage() {
  return (
    <main className="relative flex-1 bg-[#FBFFF6]">
      <Navbar />
      <ProductDetailsHero />
      <InsideFormula/>
      <BrandPartners/>
    </main>
  );
}
