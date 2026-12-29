import Navbar from "@/components/layout/Navbar";
import ProductListingHero from "@/components/product/ProductListingHero";
import ProductFilters from "@/components/product/ProductFilters";
import ProductGrid from "@/components/product/ProductGrid";
import Footer from "@/components/layout/Footer";
import { getCategories, getIngredients, getSkinTypes } from "@/services/api";

export default async function ProductCollectionsPage() {
  const [category, skinType, ingredient] = await Promise.all([
    getCategories(),
    getSkinTypes(),
    getIngredients(),
  ]);

  return (
    <>
      <Navbar variant="listing" />

      <main className="flex-1 bg-[#FBFFF6]">
        <ProductListingHero />
        <ProductFilters lists={{ category, skinType, ingredient }} />
        <ProductGrid />
      </main>

      <Footer />
    </>
  );
}
