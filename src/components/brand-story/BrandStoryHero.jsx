import Image from "next/image";
import Link from "next/link";
import { libreBaskerville } from "@/app/fonts";
import ExploreLink from "@/components/ui/ExploreLink";

const galleryItems = [
  {
    label: "Hydration",
    image: "/images/brand-story/hydration.png",
    mask: "/images/brand-story/hydration-mask.svg",
    labelClass: "bg-[#F284AE]",
    imagePosition: "left-0",
    labelPosition: "top-[53.5%] left-[10.5%] xl:top-[59.5%] xl:-left-[9%]",
  },
  {
    label: "Skincare",
    image: "/images/brand-story/skincare.png",
    mask: "/images/brand-story/skincare-mask.svg",
    labelClass: "bg-[#60C6FD]",
    imagePosition: "left-[24.23%]",
    labelPosition: "top-[21.6%] left-[3.2%] xl:top-[16.5%] xl:-left-[4%]",
  },
  {
    label: "Movement",
    image: "/images/brand-story/movement.png",
    mask: "/images/brand-story/movement-mask.svg",
    labelClass: "bg-[#CBBB1D]",
    imagePosition: "left-[48.47%]",
    labelPosition: "top-[74.7%] left-[5.6%] xl:top-[62%] xl:-left-[4.5%]",
  },
  {
    label: "Preparation",
    image: "/images/brand-story/preparation.png",
    mask: "/images/brand-story/preparation-mask.svg",
    labelClass: "bg-[#2FCD95]",
    imagePosition: "left-[72.71%]",
    labelPosition: "top-[28%] left-[4.6%] xl:top-[27%] xl:left-[3.5%]",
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
      className="hero-description flex shrink-0 items-center gap-3 self-end md:max-xl:flex-col md:max-xl:gap-5 md:max-xl:self-center xl:mt-8 xl:self-auto"
    >
      <div className="flex items-center">
        {customers.map((customer, index) => (
          <Image
            key={customer}
            src={customer}
            alt=""
            width={48}
            height={48}
            className={`size-8 rounded-lg md:size-[53px] xl:size-10 border-2 border-white object-cover ${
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

        <span className="whitespace-nowrap text-xs font-medium text-[#292929] md:max-xl:text-lg">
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
      className="relative mx-auto mt-6 w-full md:mt-12 xl:mt-10 xl:w-[85%] xl:max-w-[995.1px]"
    >
      <div className="relative aspect-[995.1/320]">
        {galleryItems.map((item, index) => (
          <div
            key={item.label}
            className={`absolute top-0 h-full w-[27.29%] ${item.imagePosition}`}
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
                  sizes="(max-width: 1279px) 27vw, 272px"
                  className="concern-zoom object-cover object-center"
                />
              </div>
            </div>

            <span
              className={`${libreBaskerville.className} ${item.labelClass} ${item.labelPosition} formula-pill absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-[32px] px-1.5 py-0.5 text-center text-[9px] font-normal italic leading-[1.3] tracking-[-0.02em] text-white md:px-2.5 md:py-1.5 md:text-sm lg:text-lg xl:px-4 xl:py-[10px] xl:text-[24px]`}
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
    <div className="mt-6 flex w-full flex-col-reverse items-start justify-between gap-6 md:flex-row md:items-end xl:mt-0 xl:min-h-[293px] xl:gap-5">
      <div
        data-reveal
        className="w-full shrink-0 md:w-[208px] lg:w-[280px] xl:w-full xl:max-w-[423px]"
      >
        <p className="text-sm leading-5 font-normal tracking-[-0.02em] text-[#2A313A] xl:text-[18px] xl:leading-[28px]">
          Innsaei was born from a simple belief that everyone deserves skincare
          that is honest, effective, and kind to the earth.
        </p>

        <ExploreLink className="mt-2 md:mt-3 xl:hidden" />

        <Link
          href="/product-collections"
          className="text-link mt-4 hidden xl:inline-flex border-b-2 border-current py-2 text-[24px] font-medium tracking-[-0.03em] text-[#004420]"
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
          sizes="(min-width: 1280px) 1035px, (min-width: 768px) 68vw, 100vw"
          className="h-auto w-full object-contain"
        />
      </div>
    </div>
  );
}

export default function BrandStoryHero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#FBFFF6] pt-3 pb-6 md:pt-6 md:pb-16 xl:bg-[#F5FFF7] xl:pt-[80px] xl:pb-[90px]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_70%,rgba(218,248,231,0.65),transparent_42%),radial-gradient(ellipse_at_15%_90%,rgba(218,245,240,0.65),transparent_38%)]" />

      <div className="site-container">
        <div
          data-no-animation
          className="flex flex-col gap-4 md:flex-row md:justify-between xl:items-start xl:gap-7"
        >
          <h1 className="hero-heading text-[28px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#14153D] md:max-w-[420px] md:text-5xl md:leading-[1.3] lg:max-w-[600px] xl:max-w-[1100px] xl:text-[clamp(38px,3.125vw,60px)] xl:leading-[1.2] xl:tracking-[-0.035em]">
            <span className="block">True beauty flows from harmony</span>

            <span
              className={`${libreBaskerville.className} block text-[32px] leading-[1.3] font-normal md:text-[56px] md:leading-[1.3] xl:mt-1 xl:text-[clamp(36px,3.75vw,72px)] xl:tracking-[-0.025em]`}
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
