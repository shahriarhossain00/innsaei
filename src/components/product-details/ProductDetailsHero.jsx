import Image from "next/image";
import { inter, libreBaskerville } from "@/app/fonts";
import ProductGallery from "./ProductGallery";
import ProductPreview from "./ProductPreview";
import ProductStores from "./ProductStores";

export default function ProductDetailsHero() {
  return (
    <section
      data-no-animation
      className="relative aspect-[1920/964.4] w-full overflow-hidden"
    >
      <Image
        src="/images/product-details/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover"
      />

      <div className="site-container @container relative z-10 h-full">
        <ProductGallery />

        <ProductPreview />

        <div className="absolute bottom-[10%] left-0 flex w-[42%] flex-col gap-[1.5cqw]">
          <div className="flex flex-col gap-[0.5cqw]">
            <p
              className={`${inter.className} hero-heading text-[1.75cqw] leading-[1.3] font-medium tracking-[-0.02em] text-[#14153D]`}
            >
              Innsaei Salicylic Acid Acne Cleansing Foam
            </p>

            <h1
              className={`${libreBaskerville.className} hero-heading text-[3.5cqw] leading-[1.3] font-bold tracking-[-0.02em] text-white`}
            >
              Refresh Your Skin Ritual.
            </h1>
          </div>

          <p
            className={`${inter.className} hero-description text-[1.125cqw] leading-[1.3] font-medium tracking-[-0.02em] text-[#F0F1F3]`}
          >
            A lightweight protective mist infused with refreshing botanical
            extracts to help keep hair feeling cool, soft, and beautifully
            revitalized throughout the day—especially after sun exposure and
            outdoor moments.
          </p>
        </div>

        <ProductStores />
      </div>
    </section>
  );
}
