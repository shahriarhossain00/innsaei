import Image from "next/image";
import Link from "next/link";
import { libreBaskerville } from "@/app/fonts";

const galleryItems = [
  {
    label: "Hydration",
    image: "/images/brand-story/hydration.png",
    mask: "/images/brand-story/hydration-mask.svg",
    labelClass: "bg-[#F284AE]",
    position: "top-[45%] -left-[35%] -translate-y-1/2",
    rotation: "md:-rotate-2",
  },
  {
    label: "Skincare",
    image: "/images/brand-story/skincare.png",
    mask: "/images/brand-story/skincare-mask.svg",
    labelClass: "bg-[#60C6FD]",
    position: "top-[9%] -left-[4%]",
    rotation: "md:rotate-2",
  },
  {
    label: "Movement",
    image: "/images/brand-story/movement.png",
    mask: "/images/brand-story/movement-mask.svg",
    labelClass: "bg-[#CBBB1D]",
    position: "top-[52%] -left-[35%] -translate-y-1/2",
    rotation: "md:-rotate-2",
  },
  {
    label: "Preparation",
    image: "/images/brand-story/preparation.png",
    mask: "/images/brand-story/preparation-mask.svg",
    labelClass: "bg-[#2FCD95]",
    position: "top-[18%] -left-[35%]",
    rotation: "md:rotate-2",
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
      className="flex shrink-0 items-center gap-3 xl:mt-8"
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
    <div className="relative mx-auto mt-10 w-full max-w-[1088px] px-5 md:px-0">
      <div className="grid grid-cols-2 items-center gap-5 md:grid-cols-4 md:gap-0">
        {galleryItems.map((item, index) => (
          <div
            key={item.label}
            className={`relative aspect-[272/320] overflow-visible md:-mr-3 ${item.rotation}`}
            style={{ zIndex: index + 1 }}
          >
            <div
              className="relative size-full overflow-hidden"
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
                sizes="(max-width: 768px) 45vw, 272px"
                className="object-cover"
              />
            </div>

            <span
              className={`absolute ${item.position} z-50 whitespace-nowrap rounded-[32px] px-4 py-[10px] text-2xl leading-[1.3] text-white shadow-sm ${libreBaskerville.className} ${item.labelClass}`}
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
      
      <div className="w-full max-w-[423px] shrink-0">
        <p className="text-[18px] leading-[28px] font-normal tracking-[-0.02em] text-[#2A313A]">
          Innsaei was born from a simple belief that everyone deserves skincare
          that is honest, effective, and kind to the earth.
        </p>

        <Link
          href="/product-collections"
          className="mt-4 inline-flex border-b-2 border-[#004420] py-2 text-[24px] font-medium tracking-[-0.03em] text-[#004420]"
        >
          Explore All Products
        </Link>
      </div>

      
      <Image
        src="/images/brand-story/innsaei-mask.png"
        alt=""
        width={2069}
        height={586}
        sizes="(min-width: 1280px) 1035px, 100vw"
        className="h-auto w-full object-contain xl:w-[1035px] xl:flex-none"
      />
    </div>
  );
}

export default function BrandStoryHero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#F5FFF7] pt-20 pb-16 md:pt-28 md:pb-20 xl:pt-[80px] xl:pb-[90px]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_70%,rgba(218,248,231,0.65),transparent_42%),radial-gradient(ellipse_at_15%_90%,rgba(218,245,240,0.65),transparent_38%)]" />

      <div className="site-container">
        <div className="flex flex-col gap-7 xl:flex-row xl:items-start xl:justify-between">
          <h1 className="max-w-[1100px] text-[clamp(38px,3.125vw,60px)] leading-[1.2] font-semibold tracking-[-0.035em] text-[#14153D]">
            <span className="block">True beauty flows from harmony</span>

            <span
              className={`${libreBaskerville.className} mt-1 block text-[clamp(36px,3.75vw,72px)] leading-[1.3] font-normal tracking-[-0.025em]`}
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
