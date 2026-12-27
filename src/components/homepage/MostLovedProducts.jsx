import ExploreLink from "@/components/ui/ExploreLink";
import ProductCard from "@/components/ui/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { products } from "@/data/products";

const mostLoved = products.slice(0, 4);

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
            {mostLoved.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
