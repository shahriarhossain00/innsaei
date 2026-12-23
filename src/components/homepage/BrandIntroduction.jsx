import Image from "next/image";
import { libreBaskerville, libreBaskervilleRegular } from "@/app/fonts";
import BrandCareCard from "./BrandCareCard";
import BrandFeatureCard from "./BrandFeatureCard";

const customers = [
  {
    image: "/images/homepage/customer-1.png",
    rotation: "-rotate-[6.61deg]",
  },
  {
    image: "/images/homepage/customer-2.png",
    rotation: "rotate-[6.25deg]",
  },
  {
    image: "/images/homepage/customer-3.png",
    rotation: "-rotate-[4.92deg]",
  },
];

export default function BrandIntroduction() {
  return (
    <section className="bg-[#FBFFF6]">
      <div className="site-container @container">
        <div className="py-[5.5cqw]">
          {/* Section Heading */}
          <div className="flex items-end justify-between gap-8">
            <h2 className="text-[#14153D]">
              <span className="block text-[3.75cqw] leading-[1.3] font-semibold tracking-[-0.02em]">
                Naturally Elevate Your Skin
              </span>

              <span
                className={`${libreBaskerville.className} block text-[4.5cqw] leading-[1.3]`}
              >
                with Korean skincare formula
              </span>
            </h2>

            {/* Customer Rating */}
            <div className="flex shrink-0 items-center gap-5">
              <div className="flex flex-col items-end gap-1">
                <Image
                  src="/icons/rating-stars.svg"
                  alt="5 out of 5 stars"
                  width={76}
                  height={12}
                />

                <p className="whitespace-nowrap text-base leading-7 tracking-[-0.02em] text-[#2D363A]">
                  <span className="text-lg font-medium">5.8M+</span> Happy
                  Customers
                </p>
              </div>

              {/* Customer Images */}
              <div className="flex items-center gap-1">
                {customers.map(({ image, rotation }) => (
                  <Image
                    key={image}
                    src={image}
                    alt=""
                    width={48}
                    height={48}
                    className={`size-12 rounded-[3.84px] border-2 border-white object-cover ${rotation}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Brand Introduction Grid */}
          <div className="mt-[3cqw] grid aspect-[1600/784] grid-cols-2 grid-rows-2 gap-x-[2cqw] gap-y-[2.125cqw]">
            {/* Left Card */}
            <BrandCareCard />

            {/* Green Card */}
            <BrandFeatureCard
              title="100% Natural"
              subtitle={
                <>
                  <span
                    className={`${libreBaskervilleRegular.className} not-italic`}
                  >
                    &amp;
                  </span>{" "}
                  Non Harmful Ingredients
                </>
              }
              description="Discover everyday skincare made with premium Ingredients for soft, fresh, and naturally healthy-looking skin"
              icon="/icons/leaf.svg"
              image="/images/homepage/natural-ingredients.png"
              decoration="/images/homepage/natural-decoration.png"
              href="/ingredients"
            />

            
            <BrandFeatureCard
              title="Loved by Millions"
              subtitle="Made for Every Skin"
              description="Discover everyday skincare made with premium Ingredients for soft, fresh, and naturally healthy looking skin"
              icon="/icons/water-drop.svg"
              image="/images/homepage/every-skin-product.png"
              decoration="/images/homepage/every-skin-decoration.png"
              href="/ingredients"
              alignRight
            />
          </div>
        </div>
      </div>
    </section>
  );
}
