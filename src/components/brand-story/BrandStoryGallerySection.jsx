import Image from "next/image";
import Link from "next/link";
import { libreBaskerville } from "@/app/fonts";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { getInnovatingSection, withDefaults } from "@/services/api";
import GalleryTiles from "./GalleryTiles";

const defaultContent = {
  heading: "Innovating For",
  heading_italic: "Skin That Glows",
  description:
    "Webflow is a powerful visual development platform that allows designers to build fully responsive websites without writing a single line of code.",
  primary_cta_text: "Explore Products",
  primary_cta_link: "/product",
  secondary_cta_text: "Contact Us",
  secondary_cta_link: "/contact",
};

function GalleryDecoration() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-1/2 z-0 h-[240px] w-full max-w-[1000px] md:h-[320px] xl:h-[600px] -translate-x-1/2 select-none"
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

function GalleryActions({ content }) {
  return (
    <div
      data-reveal
      className="mt-8 grid w-full max-w-[364px] grid-cols-2 gap-4 max-xl:*:w-full max-xl:*:min-w-0 max-xl:*:justify-center max-xl:*:gap-1.5! max-xl:*:px-2! max-xl:*:whitespace-nowrap max-md:*:text-sm! xl:mt-10 xl:flex xl:w-auto xl:max-w-none xl:flex-wrap xl:items-center xl:justify-center xl:gap-6"
    >
      <PrimaryButton href={content.primary_cta_link}>
        {content.primary_cta_text}
      </PrimaryButton>

      <Link
        href={content.secondary_cta_link}
        className="text-link inline-flex h-11 min-w-[180px] items-center justify-center gap-3 rounded-lg border-[1.5px] border-[#E5E5E5] bg-gradient-to-b from-[#E8E8E8] to-white px-6 text-base font-medium tracking-[-0.02em] text-[#1A1A1A] shadow-[0_4px_4px_rgba(186,186,186,0.2)] max-md:px-3 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)] md:h-12 xl:h-14 xl:w-[213px] xl:text-lg"
      >
        {content.secondary_cta_text}
        <span aria-hidden="true" className="text-xl leading-none">
          →
        </span>
      </Link>
    </div>
  );
}

function GalleryCollage() {
  return (
    <div
      data-reveal
      className="relative mx-auto mt-16 hidden w-full max-w-[1600px] xl:block"
    >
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

export default async function BrandStoryGallerySection() {
  const data = await getInnovatingSection();
  const content = withDefaults(data, defaultContent);
  return (
    <section className="relative w-full overflow-hidden bg-white pt-8 pb-6 max-xl:bg-[radial-gradient(circle_at_100%_12%,rgba(208,234,250,0.45),transparent_42%)] md:pb-10 xl:pt-[140px] xl:pb-[min(5.15625vw,99px)]">
      <GalleryDecoration />

      <div className="site-container relative z-10">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center text-center">
          <div data-reveal>
            <h2 className="text-2xl leading-[1.3] font-semibold tracking-[-0.02em] text-[#14153D] md:text-[32px] md:leading-[1.3] xl:text-[clamp(32px,3.125vw,60px)]">
              {content.heading}
            </h2>

            <p
              className={`${libreBaskerville.className} text-[28px] leading-[1.3] text-[#14153D] italic md:text-4xl md:leading-[1.3] xl:text-[clamp(38px,3.75vw,72px)] xl:tracking-[-0.03em]`}
            >
              {content.heading_italic}
            </p>
          </div>

          <p className="mt-3 max-w-[415px] text-sm leading-5 text-[#475263] xl:mt-5 xl:max-w-[800px] xl:text-[18px] xl:leading-7">
            {content.description}
          </p>

          <GalleryActions content={content} />
        </div>

        <GalleryTiles />
        <GalleryCollage />
      </div>
    </section>
  );
}
