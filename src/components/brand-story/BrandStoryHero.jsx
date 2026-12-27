import Image from "next/image";
import Link from "next/link";
import { libreBaskerville } from "@/app/fonts";

const galleryItems = [
  {
    label: "Hydration",
    image: "/images/brand-story/hydration.png",
    mask: "/images/brand-story/hydration-mask.svg",
    labelClass: "bg-[#F284AE]",
    imagePosition: "md:left-0",
    labelPosition: "md:top-[59.5%] md:-left-[9%]",
  },
  {
    label: "Skincare",
    image: "/images/brand-story/skincare.png",
    mask: "/images/brand-story/skincare-mask.svg",
    labelClass: "bg-[#60C6FD]",
    imagePosition: "md:left-[24.23%]",
    labelPosition: "md:top-[16.5%] md:-left-[4%]",
  },
  {
    label: "Movement",
    image: "/images/brand-story/movement.png",
    mask: "/images/brand-story/movement-mask.svg",
    labelClass: "bg-[#CBBB1D]",
    imagePosition: "md:left-[48.47%]",
    labelPosition: "md:top-[62%] md:-left-[4.5%]",
  },
  {
    label: "Preparation",
    image: "/images/brand-story/preparation.png",
    mask: "/images/brand-story/preparation-mask.svg",
    labelClass: "bg-[#2FCD95]",
    imagePosition: "md:left-[72.71%]",
    labelPosition: "md:top-[27%] md:left-[3.5%]",
  },
];

const customers = [
  "/images/homepage/customer-1.png",
  "/images/homepage/customer-2.png",
  "/images/homepage/customer-3.png",
];

function CustomerProof() {
  return (
    <div
      aria-label="5.8 million plus happy customers"
      className="hero-description flex shrink-0 items-center gap-3 xl:mt-8"
    >
      <div className="flex items-center">
        {customers.map((customer, index) => (
          <Image
            key={customer}
            src={customer}
            alt=""
            width={48}
            height={48}
            className={`size-10 rounded-lg border-2 border-white object-cover ${
              index > 0 ? "-ml-3" : ""
            }`}
          />
        ))}
      </div>

      <div className="flex flex-col gap-0.5">
        <Image
          src="/icons/rating-stars.svg"
          alt="5 stars"
          width={76}
          height={15}
        />

        <span className="whitespace-nowrap text-xs font-medium text-[#292929]">
          5.8M+ Happy Customers
        </span>
      </div>
    </div>
  );
}

function BrandGallery() {
  return (
    <div
      data-no-animation
      className="relative mx-auto mt-10 w-full md:w-[85%] md:max-w-[995.1px]"
    >
      <div className="relative grid grid-cols-2 gap-4 md:block md:aspect-[995.1/320]">
        {galleryItems.map((item, index) => (
          <div
            key={item.label}
            className={`relative aspect-[271.6/320] overflow-visible md:absolute md:top-0 md:h-full md:w-[27.29%] ${item.imagePosition}`}
          >
            <div
              className="hero-button relative size-full"
              style={{
                "--fade-delay": `${600 + index * 150}ms`,
              }}
            >
              <div
                className="concern-image relative size-full overflow-hidden"
                style={{
                  WebkitMaskImage: `url("${item.mask}")`,
                  maskImage: `url("${item.mask}")`,
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                  WebkitMaskSize: "100% 100%",
                  maskSize: "100% 100%",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="(max-width: 767px) 45vw, 272px"
                  className="concern-zoom object-cover object-center"
                />
              </div>
            </div>

            <span
              className={`${libreBaskerville.className} ${item.labelClass} ${item.labelPosition} formula-pill absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-[32px] px-3 py-1.5 text-center text-sm font-normal italic leading-[1.3] tracking-[-0.02em] text-white max-md:left-1/2 max-md:top-[80%] md:px-4 md:py-[10px] md:text-[18px] lg:text-[22px] xl:text-[24px]`}
              style={{
                animation: `fadeIn 800ms var(--ease-out) ${
                  900 + index * 150
                }ms backwards`,
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrandIntroduction() {
  return (
    <div className="flex w-full flex-col items-start justify-between gap-8 xl:min-h-[293px] xl:flex-row xl:items-end xl:gap-5">
      <div data-reveal className="w-full max-w-[423px] shrink-0">
        <p className="text-[18px] font-normal leading-[28px] tracking-[-0.02em] text-[#2A313A]">
          Innsaei was born from a simple belief that everyone deserves skincare
          that is honest, effective, and kind to the earth.
        </p>

        <Link
          href="/product-collections"
          className="text-link mt-4 inline-flex border-b-2 border-current py-2 text-[24px] font-medium tracking-[-0.03em] text-[#004420]"
        >
          Explore All Products
        </Link>
      </div>

      <div data-reveal className="w-full min-w-0 xl:max-w-[1035px]">
        <Image
          src="/images/brand-story/innsaei-mask.png"
          alt=""
          width={2069}
          height={586}
          sizes="(min-width: 1280px) 1035px, 100vw"
          className="h-auto w-full object-contain"
        />
      </div>
    </div>
  );
}

export default function BrandStoryHero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#F5FFF7] pt-20 pb-16 md:pt-28 md:pb-20 xl:pt-[80px] xl:pb-[90px]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_70%,rgba(218,248,231,0.65),transparent_42%),radial-gradient(ellipse_at_15%_90%,rgba(218,245,240,0.65),transparent_38%)]" />

      <div className="site-container">
        <div
          data-no-animation
          className="flex flex-col gap-7 xl:flex-row xl:items-start xl:justify-between"
        >
          <h1 className="hero-heading max-w-[1100px] text-[clamp(38px,3.125vw,60px)] font-semibold leading-[1.2] tracking-[-0.035em] text-[#14153D]">
            <span className="block">True beauty flows from harmony</span>

            <span
              className={`${libreBaskerville.className} mt-1 block text-[clamp(36px,3.75vw,72px)] font-normal leading-[1.3] tracking-[-0.025em]`}
            >
              between nature, science, &amp; self
            </span>
          </h1>

          <CustomerProof />
        </div>

        <BrandGallery />

        <BrandIntroduction />
      </div>
    </section>
  );
}
