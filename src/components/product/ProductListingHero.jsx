import Image from "next/image";
import { inter, libreBaskervilleRegular } from "@/app/fonts";
import { getPromoImage } from "@/services/api";

export default async function ProductListingHero() {
  const promo = await getPromoImage();
  return (
    <section
      data-no-animation
      className="relative mt-3 h-[52px] w-full overflow-hidden md:mt-8 md:h-[100px] xl:mt-0 xl:h-[250.4px]"
    >
      <Image
        src={
          promo?.image ??
          "/images/product-collections/daily-essentials-banner.png"
        }
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="site-container relative z-10 flex h-full flex-col justify-center text-center md:text-left">
        <h1
          className={`${libreBaskervilleRegular.className} hero-heading text-base leading-[1.3] md:text-2xl md:leading-[1.3] xl:text-[48px] xl:leading-[1.3] font-medium tracking-[-0.02em] text-[#2A313A]`}
        >
          Daily Essentials
        </h1>

        <p
          className={`${inter.className} hero-description text-xs leading-4 md:mt-1 md:text-sm md:leading-5 xl:mt-2 xl:text-[18px] xl:leading-7 font-normal tracking-[-0.02em] text-[#5B6A7E]`}
        >
          For healthy, Glowing skin
        </p>
      </div>
    </section>
  );
}
