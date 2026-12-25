import ProductCard from "./ProductCard";

const products = [
  { id: 1, image: "homepage/sunscreen.png", badge: "New Arrival", price: 195 },
  {
    id: 2,
    image: "homepage/acne-cleanser.png",
    badge: "New Arrival",
    price: 812,
  },
  {
    id: 3,
    image: "homepage/micellar-water.png",
    badge: "Bestseller",
    price: 571,
  },
  { id: 4, image: "homepage/body-oil.png", badge: "New Arrival", price: 694 },
  {
    id: 5,
    image: "product-collections/low-ph-cleanser.png",
    badge: "Bestseller",
    price: 297,
  },
  {
    id: 6,
    image: "product-collections/niacinamide-serum.png",
    badge: "New Arrival",
    price: 387,
  },
  {
    id: 7,
    image: "product-collections/salicylic-serum.png",
    badge: "Bestseller",
    price: 220,
  },
  { id: 8, image: "homepage/sunscreen.png", badge: "New Arrival", price: 517 },
  {
    id: 9,
    image: "homepage/acne-cleanser.png",
    badge: "New Arrival",
    price: 812,
  },
];

const productDetails = {
  name: "Innsaei Salicylic Acid Acne Solution Cleanser 250ml",
  description: "Plumps, smooths, oil control",
  volume: "250ml",
  rating: 5,
};

function ProductLoader() {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center gap-2 pt-8 pb-10 xl:pt-16 xl:pb-20"
    >
      <div
        aria-hidden="true"
        className="relative size-8 motion-safe:animate-spin xl:size-14"
      >
        {Array.from({ length: 10 }, (_, index) => (
          <span
            key={index}
            className="absolute top-0 left-1/2 size-1.5 -translate-x-1/2 origin-[50%_16px] rounded-full bg-[#432818] xl:size-3 xl:origin-[50%_28px]"
            style={{
              transform: `rotate(${index * 36}deg)`,
              opacity: 1 - index * 0.095,
            }}
          />
        ))}
      </div>

      <span className="text-sm leading-5 font-medium xl:text-xl xl:leading-7 tracking-[-0.02em] text-[#432818]">
        Loading...
      </span>
    </div>
  );
}

export default function ProductGrid({ isLoading = false }) {
  return (
    <section className="site-container pt-3 md:pt-5 xl:pt-8">
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-8 xl:grid-cols-4 xl:gap-x-8 xl:gap-y-12 md:max-xl:[&>:last-child]:flex [&>:last-child]:hidden">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={{
              ...productDetails,
              ...product,
              image: `/images/${product.image}`,
              price: product.price.toFixed(2),
            }}
          />
        ))}
      </div>

      {isLoading && <ProductLoader />}
    </section>
  );
}
