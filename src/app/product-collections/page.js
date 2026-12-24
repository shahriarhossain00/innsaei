import Navbar from "@/components/layout/Navbar";
import ProductListingHero from "@/components/product-collections/ProductListingHero";
import ProductFilters from "@/components/product-collections/ProductFilters";
import ProductGrid from "@/components/product-collections/ProductGrid";
import Footer from "@/components/layout/Footer";

export default function ProductCollectionsPage() {
  return (
    <>
      <Navbar variant="listing" />

      <main className="flex-1 bg-[#FBFFF6]">
        <ProductListingHero />
        <ProductFilters />
        <ProductGrid isLoading />
      </main>

      <Footer variant="listing" />
    </>
  );
}
