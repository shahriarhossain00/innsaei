import Image from "next/image";
import { libreBaskervilleSemiBoldItalic } from "@/app/fonts";

export default function ContactHeroSection() {
  return (
    <section className="relative w-full pt-8 xl:pt-[45px]">
      <div className="site-container @container">
        <div className="relative isolate flex min-h-[360px] w-full items-center overflow-hidden rounded-[32px] bg-[#252920] xl:aspect-[1600/552.3] xl:min-h-0">
          <Image
            src="/images/contact-us/contact-hero.png"
            alt=""
            fill
            preload
            sizes="(min-width: 1920px) 1600px, (min-width: 1280px) 83.333vw, 100vw"
            className="absolute inset-0 -z-10 object-cover object-center"
          />

          <div className="relative z-10 flex w-full flex-col items-start gap-6 px-8 py-12 xl:max-w-[49%] xl:gap-[2cqw] xl:px-0 xl:py-0 xl:pl-[3.5cqw]">
            <h1 className="text-left text-[36px] font-semibold leading-[1.3] tracking-[-0.02em] text-white xl:text-[3.75cqw]">
              <span className="block">Connect with the Care</span>

              <span
                className={`${libreBaskervilleSemiBoldItalic.className} block text-[40px] font-semibold italic leading-[1.3] tracking-[-0.02em] xl:text-[4.5cqw]`}
              >
                Behind Innsaei
              </span>
            </h1>

            <p className="max-w-[710px] text-left text-[16px] font-normal leading-7 tracking-[-0.02em] text-[#F0F1F3] xl:text-[clamp(16px,1.125cqw,18px)]">
              Innsaei was born from a simple belief that everyone deserves
              skincare that is honest, effective, and kind to the earth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
