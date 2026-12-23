import Image from "next/image";
import { libreBaskerville } from "@/app/fonts";
import PrimaryButton from "@/components/ui/PrimaryButton";
import HeroReviews from "./HeroReviews";

export default function HeroSection() {
  return (
    <section className="relative h-dvh w-full overflow-hidden">
      <Image
        src="/images/homepage/hero.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-top"
      />

      <div className="site-container relative z-10 flex h-full items-end pb-[13.33dvh]">
        <div className="flex max-w-[622px] flex-col items-start text-white">
          <h1 className="text-[min(5.208vw,9.8dvh,100px)] leading-[1.2] font-semibold tracking-[-0.02em]">
            Daily
            <br />
            Ritual For
            <span
              className={`${libreBaskerville.className} block whitespace-nowrap leading-[1.3] tracking-normal`}
            >
              Radiant Skin
            </span>
          </h1>

          <p className="mt-6 max-w-[545px] text-xl leading-7 font-normal tracking-[-0.02em]">
            Discover everyday skincare made with premium
            <br />
            Ingredients for soft, fresh, and naturally healthy-looking skin
          </p>

          <div className="mt-12">
            <PrimaryButton href="/product-collections">
              Explore Products
            </PrimaryButton>
          </div>
        </div>
      </div>

      <HeroReviews />
    </section>
  );
}
