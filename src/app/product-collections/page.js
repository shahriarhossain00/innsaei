import Navbar from "@/components/layout/Navbar";
import ProductListingHero from "@/components/product/ProductListingHero";
import ProductFilters from "@/components/product/ProductFilters";
import ProductGrid from "@/components/product/ProductGrid";
import Footer from "@/components/layout/Footer";

export default function ProductCollectionsPage() {
  return (
    <>
      <Navbar variant="listing" />

      <main className="flex-1 bg-[#FBFFF6]">
        <ProductListingHero />
        <ProductFilters />
        <ProductGrid />
      </main>

      <Footer variant="listing" />
    </>
  );
}
