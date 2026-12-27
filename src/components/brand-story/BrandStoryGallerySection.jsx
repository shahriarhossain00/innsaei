import Image from "next/image";
import Link from "next/link";
import { libreBaskerville } from "@/app/fonts";
import PrimaryButton from "@/components/ui/PrimaryButton";

function GalleryDecoration() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-1/2 z-0 h-[600px] w-full max-w-[1000px] -translate-x-1/2 select-none"
    >
      <Image
        src="/images/brand-story/gallery-leaf-decoration.svg"
        alt=""
        fill
        sizes="(min-width: 1280px) 1000px, 100vw"
        className="object-contain"
        style={{
          filter: "grayscale(1) brightness(1.3)",
          opacity: 0.22,
        }}
      />
    </div>
  );
}

function GalleryActions() {
  return (
    <div
      data-reveal
      className="mt-10 flex flex-wrap items-center justify-center gap-4 md:gap-6"
    >
      <PrimaryButton href="/product-collections">
        Explore Products
      </PrimaryButton>

      <Link
        href="/contact-us"
        className="text-link inline-flex h-11 min-w-[180px] items-center justify-center gap-3 rounded-lg border-[1.5px] border-[#E5E5E5] bg-gradient-to-b from-[#E8E8E8] to-white px-6 text-base font-medium tracking-[-0.02em] text-[#1A1A1A] shadow-[0_4px_4px_rgba(186,186,186,0.2)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)] md:h-12 xl:h-14 xl:w-[213px] xl:text-lg"
      >
        Contact Us
        <span aria-hidden="true" className="text-xl leading-none">
          →
        </span>
      </Link>
    </div>
  );
}

function GalleryCollage() {
  return (
    <div data-reveal className="relative mx-auto mt-16 w-full max-w-[1600px]">
      <Image
        src="/images/brand-story/gallery-collage.png"
        alt="Innsaei community, customers and skincare products"
        width={1591}
        height={493}
        sizes="(min-width: 1920px) 1600px, 100vw"
        className="relative z-0 mx-auto h-auto w-full max-w-[1591px] object-contain"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[27%] w-full"
        style={{
          background: `linear-gradient(
            180deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.08) 25%,
            rgba(255, 255, 255, 0.38) 55%,
            rgba(255, 255, 255, 0.78) 85%,
            #FFFFFF 100%
          )`,
        }}
      />
    </div>
  );
}

export default function BrandStoryGallerySection() {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-20 pb-12 md:pt-28 md:pb-16 xl:pt-[140px] xl:pb-[min(5.15625vw,99px)]">
      <GalleryDecoration />

      <div className="site-container relative z-10">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center text-center">
          <div data-reveal>
            <h2 className="text-[clamp(32px,3.125vw,60px)] font-semibold leading-[1.3] tracking-[-0.02em] text-[#14153D]">
              Innovating For
            </h2>

            <p
              className={`${libreBaskerville.className} text-[clamp(38px,3.75vw,72px)] italic leading-[1.3] tracking-[-0.03em] text-[#14153D]`}
            >
              Skin That Glows
            </p>
          </div>

          <p className="mt-5 max-w-[800px] text-[14px] leading-6 text-[#475263] md:text-[18px] md:leading-7">
            Webflow is a powerful visual development platform that allows
            designers to build fully responsive websites without writing a
            single line of code.
          </p>

          <GalleryActions />
        </div>

        <GalleryCollage />
      </div>
    </section>
  );
}
