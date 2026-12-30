import Image from "next/image";
import { libreBaskervilleSemiBoldItalic } from "@/app/fonts";
import { withDefaults } from "@/services/api";

const defaultContent = {
  hero_title: "Connect with the Care",
  hero_subtitle: "Behind Innsaei",
  hero_description:
    "Innsaei was born from a simple belief that everyone deserves skincare that is honest, effective, and kind to the earth.",
  hero_image: "/images/contact-us/contact-hero.png",
};

export default function ContactHeroSection({ data }) {
  const content = withDefaults(data, defaultContent);
  return (
    <section data-no-animation className="relative w-full pt-4 xl:pt-[45px]">
      <div className="site-container @container">
        <div className="relative isolate flex aspect-[1600/552.3] w-full items-center overflow-hidden rounded-lg bg-[#252920] md:rounded-2xl xl:rounded-[32px]">
          <Image
            src={content.hero_image}
            alt=""
            fill
            preload
            sizes="(min-width: 1920px) 1600px, (min-width: 1280px) 83.333vw, (min-width: 768px) calc(100vw - 48px), calc(100vw - 32px)"
            className="absolute inset-0 -z-10 object-cover object-center"
          />

          <div className="relative z-10 flex w-full flex-col items-start pl-4 md:pl-8 xl:max-w-[49%] xl:gap-[2cqw] xl:pl-[3.5cqw]">
            <h1 className="hero-heading text-left text-[5.54cqw] font-semibold leading-[1.3] tracking-[-0.02em] text-white md:text-[5.55cqw] xl:text-[3.75cqw]">
              <span className="block">{content.hero_title}</span>

              <span
                className={`${libreBaskervilleSemiBoldItalic.className} block text-[6.65cqw] font-semibold italic leading-[1.3] tracking-[-0.02em] md:text-[6.67cqw] xl:text-[4.5cqw]`}
              >
                {content.hero_subtitle}
              </span>
            </h1>

            <p className="hero-description hidden max-w-[710px] text-left font-normal leading-7 tracking-[-0.02em] text-[#F0F1F3] xl:block xl:text-[clamp(16px,1.125cqw,18px)]">
              {content.hero_description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
