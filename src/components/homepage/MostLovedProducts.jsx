import ExploreLink from "@/components/ui/ExploreLink";
import ProductCard from "@/components/ui/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { products } from "@/data/products";
import { withDefaults } from "@/services/api";

const mostLoved = products.slice(0, 4);

const defaultHeading = {
  title1: "Most Loved Products",
  title2: "For Everyday Skin",
  description:
    "Everyday skincare made with premium\nIngredients for soft, fresh, & healthy-looking skin",
};

export default function MostLovedProducts({ data, className = "bg-white" }) {
  const heading = withDefaults(data, defaultHeading);

  return (
    <section className={className}>
      <div className="site-container @container">
        <div className="flex flex-col gap-5 py-8 md:gap-6 xl:gap-[3cqw] xl:py-[5.5cqw]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading title={heading.title1} accent={heading.title2} />

            <div className="flex max-w-[444px] flex-col items-start gap-3 md:items-end md:text-right xl:gap-4">
              <p className="text-sm leading-[22px] font-normal tracking-[-0.02em] whitespace-pre-line text-[#2A313A] xl:text-xl xl:leading-7">
                {heading.description}
              </p>

              <ExploreLink text={data?.cta_text} href={data?.cta_url} />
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
