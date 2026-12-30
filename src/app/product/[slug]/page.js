import { notFound } from "next/navigation";
import MostLovedProducts from "@/components/homepage/MostLovedProducts";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import BrandPartners from "@/components/product/productDetails/BrandPartners";
import FrequentQuestions from "@/components/product/productDetails/FrequentQuestions";
import InsideFormula from "@/components/product/productDetails/InsideFormula";
import ProductDetailsHero from "@/components/product/productDetails/ProductDetailsHero";
import ThoughtfulCare from "@/components/product/productDetails/ThoughtfulCare";
import { getProduct, products } from "@/data/products";
import {
  getBenefitHeading,
  getBenefits,
  getRelatedHeading,
} from "@/services/api";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const [benefitHeading, benefits, relatedHeading] = await Promise.all([
    getBenefitHeading(),
    getBenefits(product.id),
    getRelatedHeading(),
  ]);

  return (
    <>
      <main className="relative flex-1 bg-[#FBFFF6]">
        <Navbar />
        <ProductDetailsHero product={product} />
        <InsideFormula data={benefitHeading} benefits={benefits} />
        <div className="soft-glow">
          <BrandPartners />
          <ThoughtfulCare />
        </div>
        <MostLovedProducts className="bg-transparent" data={relatedHeading} />
        <FrequentQuestions productId={product.id} />
      </main>

      <Footer />
    </>
  );
}
