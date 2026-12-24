import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    image: "Product1.png",
    badge: "New Arrival",
    price: 195,
  },
  {
    id: 2,
    image: "Product2.png",
    badge: "New Arrival",
    price: 812,
  },
  {
    id: 3,
    image: "Product3.png",
    badge: "Bestseller",
    price: 571,
  },
  {
    id: 4,
    image: "Product4.png",
    badge: "New Arrival",
    price: 694,
  },
  {
    id: 5,
    image: "Product5.png",
    badge: "Bestseller",
    price: 297,
  },
  {
    id: 6,
    image: "Product6.png",
    badge: "New Arrival",
    price: 387,
  },
  {
    id: 7,
    image: "Product7.png",
    badge: "Bestseller",
    price: 220,
  },
  {
    id: 8,
    image: "Product1.png",
    badge: "New Arrival",
    price: 517,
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
      className="flex flex-col items-center justify-center gap-2 pt-16 pb-20"
    >
      <div
        aria-hidden="true"
        className="relative size-14 motion-safe:animate-spin"
      >
        {Array.from({ length: 10 }, (_, index) => (
          <span
            key={index}
            className="absolute top-0 left-1/2 size-3 -translate-x-1/2 rounded-full bg-[#432818]"
            style={{
              transformOrigin: "50% 28px",
              transform: `rotate(${index * 36}deg)`,
              opacity: 1 - index * 0.095,
            }}
          />
        ))}
      </div>

      <span className="text-xl leading-7 font-medium tracking-[-0.02em] text-[#432818]">
        Loading...
      </span>
    </div>
  );
}

export default function ProductGrid({ isLoading = false }) {
  return (
    <section className="site-container pt-8">
      <div className="grid grid-cols-4 gap-x-8 gap-y-12">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={{
              ...productDetails,
              ...product,
              image: `/images/product-collections/${product.image}`,
              price: product.price.toFixed(2),
            }}
          />
        ))}
      </div>

      {isLoading && <ProductLoader />}
    </section>
  );
}
