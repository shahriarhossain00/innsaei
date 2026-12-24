import Image from "next/image";
import { inter, libreBaskervilleRegular } from "@/app/fonts";

export default function ProductListingHero() {
  return (
    <section
      data-no-animation
      className="relative h-[250.4px] w-full overflow-hidden"
    >
      <Image
        src="/images/product-collections/daily-essentials-banner.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="site-container relative z-10 flex h-full flex-col justify-center">
        <h1
          className={`${libreBaskervilleRegular.className} hero-heading text-[48px] leading-[1.3] font-medium tracking-[-0.02em] text-[#2A313A]`}
        >
          Daily Essentials
        </h1>

        <p
          className={`${inter.className} hero-description mt-2 text-[18px] leading-7 font-normal tracking-[-0.02em] text-[#5B6A7E]`}
        >
          For healthy, Glowing skin
        </p>
      </div>
    </section>
  );
}
