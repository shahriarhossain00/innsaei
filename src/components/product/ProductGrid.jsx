import ProductCard from "./ProductCard";
import { products } from "@/data/products";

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
    <section className="site-container pt-3 pb-10 md:pt-5 xl:pt-8 xl:pb-20">
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-8 xl:grid-cols-4 xl:gap-x-8 xl:gap-y-12 md:max-xl:[&>:last-child]:flex [&>:last-child]:hidden">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {isLoading && <ProductLoader />}
    </section>
  );
}
