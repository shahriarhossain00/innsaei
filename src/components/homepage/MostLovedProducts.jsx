import ExploreLink from "@/components/ui/ExploreLink";
import ProductCard from "@/components/ui/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";

const products = [
  {
    id: 1,
    name: "Innsaei Salicylic Acid Acne Solution Cleanser 250ml",
    image: "/images/homepage/sunscreen.png",
    imageAlt: "Innsaei Lightweight UV Sunscreen SPF 50+",
    description: "Plumps, smooths, oil control",
    price: 195,
    volume: "250ml",
    rating: 5,
    badge: "New Arrival",
    href: "/product-details/sunscreen",
  },
  {
    id: 2,
    name: "Innsaei Salicylic Acid Acne Solution Cleanser 250ml",
    image: "/images/homepage/acne-cleanser.png",
    imageAlt: "Innsaei Salicylic Acid Acne Cleansing Foam",
    description: "Plumps, smooths, oil control",
    price: 812,
    volume: "250ml",
    rating: 5,
    badge: "New Arrival",
    href: "/product-details/acne-cleanser",
  },
  {
    id: 3,
    name: "Innsaei Salicylic Acid Acne Solution Cleanser 250ml",
    image: "/images/homepage/micellar-water.png",
    imageAlt: "Innsaei Low pH Micellar Cleansing Water",
    description: "Plumps, smooths, oil control",
    price: 571,
    volume: "250ml",
    rating: 5,
    badge: "Bestseller",
    href: "/product-details/micellar-water",
  },
  {
    id: 4,
    name: "Innsaei Salicylic Acid Acne Solution Cleanser 250ml",
    image: "/images/homepage/body-oil.png",
    imageAlt: "Innsaei Pure Radiance Body Oil",
    description: "Plumps, smooths, oil control",
    price: 694,
    volume: "250ml",
    rating: 5,
    badge: "New Arrival",
    href: "/product-details/body-oil",
  },
];

export default function MostLovedProducts({ className = "bg-white" }) {
  return (
    <section className={className}>
      <div className="site-container @container">
        <div className="flex flex-col gap-5 py-8 md:gap-6 xl:gap-[3cqw] xl:py-[5.5cqw]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              title="Most Loved Products"
              accent="For Everyday Skin"
            />

            <div className="flex max-w-[444px] flex-col items-start gap-3 md:items-end md:text-right xl:gap-4">
              <p className="text-sm leading-[22px] font-normal tracking-[-0.02em] text-[#2A313A] xl:text-xl xl:leading-7">
                Everyday skincare made with premium
                <br />
                Ingredients for soft, fresh, &amp; healthy-looking skin
              </p>

              <ExploreLink />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-6 xl:grid-cols-4 xl:gap-[2cqw] md:max-xl:[&>:nth-child(3)]:hidden">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
