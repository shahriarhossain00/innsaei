import Image from "next/image";
import { inter, libreBaskervilleBoldItalic } from "@/app/fonts";
import { getProductHero, withDefaults } from "@/services/api";
import ProductGallery from "./ProductGallery";
import ProductPreview from "./ProductPreview";
import ProductStores from "./ProductStores";

const defaultContent = {
  background_image: "/images/product-details/hero.png",
  title2: "Refresh Your Skin Ritual.",
  description:
    "A lightweight protective mist infused with refreshing botanical extracts to help keep hair feeling cool, soft, and beautifully revitalized throughout the day—especially after sun exposure and outdoor moments.",
};

export default async function ProductDetailsHero({ product }) {
  const data = await getProductHero(product.id);
  const content = withDefaults(data, {
    ...defaultContent,
    title1: product.name,
  });

  return (
    <section
      data-no-animation
      className="relative h-[844px] w-full overflow-hidden md:aspect-[768/420] md:h-auto xl:aspect-[1920/964.4]"
    >
      <Image
        src={content.background_image}
        alt=""
        fill
        priority
        sizes="(min-width: 768px) 110vw, 430vw"
        className="object-cover object-[71%] md:object-right xl:object-center"
      />

      <div
        className={`${inter.className} site-container @container relative h-full`}
      >
        <ProductGallery />

        <ProductPreview product={product} />

        <div className="absolute inset-x-0 bottom-4 flex flex-col gap-3 rounded-lg bg-[#4B5B63]/40 px-4 py-5 backdrop-blur-[12px] md:right-auto md:bottom-8 md:w-[480px] md:rounded-none md:bg-transparent md:p-0 md:backdrop-blur-none xl:bottom-[10%] xl:w-[42%] xl:gap-[1.5cqw]">
          <div className="flex flex-col xl:gap-[0.5cqw]">
            <p className="hero-heading text-xs md:text-sm leading-[1.3] font-medium tracking-[-0.02em] text-[#14153D] xl:text-[1.75cqw]">
              {content.title1}
            </p>

            <h1
              className={`${libreBaskervilleBoldItalic.className} hero-heading text-[clamp(22px,7.1vw,28px)] leading-[1.3] tracking-[-0.02em] whitespace-nowrap text-white xl:text-[3.5cqw]`}
            >
              {content.title2}
            </h1>
          </div>

          <p className="hero-description text-[13px] leading-5 md:text-sm md:leading-5 tracking-[-0.02em] text-[#F0F1F3] xl:text-[1.125cqw] xl:leading-[1.3] xl:font-medium">
            {content.description}
          </p>
        </div>

        <ProductStores price={product.price} />
      </div>
    </section>
  );
}
