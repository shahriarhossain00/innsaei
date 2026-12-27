import Image from "next/image";
import Link from "next/link";
import { libreBaskerville } from "@/app/fonts";

const galleryItems = [
  {
    label: "Hydration",
    image: "/images/homepage/hydration.png",
    labelClass: "bg-[#F078A7]",
    position: "top-[43%] -left-5",
    rotation: "md:-rotate-2",
  },
  {
    label: "Skincare",
    image: "/images/homepage/brand-care.png",
    labelClass: "bg-[#51B9D8]",
    position: "top-7 right-4",
    rotation: "md:rotate-2",
  },
  {
    label: "Movement",
    image: "/images/homepage/hero.jpg",
    labelClass: "bg-[#C3C72F]",
    position: "top-[45%] -left-5",
    rotation: "md:-rotate-2",
  },
  {
    label: "Preparation",
    image: "/images/homepage/sunscreen.png",
    labelClass: "bg-[#32C99B]",
    position: "top-7 left-4",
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
    <div className="relative mx-auto mt-12 w-full max-w-[1020px] px-5 md:px-0 xl:mt-10">
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-0 md:items-center">
        {galleryItems.map((item, index) => (
          <div
            key={item.label}
            className={`relative z-10 aspect-[0.78/1] overflow-visible md:-mr-3 ${item.rotation}`}
            style={{ zIndex: 4 - index }}
          >
            <div className="relative size-full overflow-hidden rounded-[32px] md:rounded-[42px]">
              <Image
                src={item.image}
                alt={item.label}
                fill
                sizes="(max-width: 768px) 45vw, 260px"
                className="object-cover"
              />
            </div>

            <span
              className={`absolute ${item.position} z-20 rounded-full px-4 py-2 font-serif text-sm italic text-white shadow-sm md:px-5 md:py-2.5 md:text-base ${item.labelClass}`}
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
    <div className="relative mt-10 flex min-h-[230px] items-end justify-between gap-8 overflow-hidden xl:mt-8">
      <div className="relative z-10 max-w-[370px] pb-5">
        <p className="text-sm leading-6 font-normal tracking-[-0.02em] text-[#292929]">
          Innsaei was born from a simple belief that everyone deserves skincare
          that is honest, effective, and kind to the earth.
        </p>

        <Link
          href="/product-collections"
          className="mt-4 inline-flex items-center gap-2 border-b border-[#005B35] pb-1 text-sm font-medium text-[#005B35]"
        >
          Explore All Products
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 select-none text-[clamp(110px,17vw,300px)] leading-[0.85] font-black tracking-[-0.105em] text-transparent bg-clip-text"
        style={{
          backgroundImage: "url('/images/homepage/hero.jpg')",
          backgroundPosition: "center 45%",
          backgroundSize: "cover",
        }}
      >
        innsaei
      </div>
    </div>
  );
}

export default function BrandStoryHero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#F5FFF7] pt-20 pb-16 md:pt-28 md:pb-20 xl:pt-[150px] xl:pb-[90px]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_70%,rgba(218,248,231,0.65),transparent_42%),radial-gradient(ellipse_at_15%_90%,rgba(218,245,240,0.65),transparent_38%)]" />

      <div className="site-container">
        <div className="flex flex-col gap-7 xl:flex-row xl:items-start xl:justify-between">
          <h1 className="max-w-[900px] text-[clamp(38px,3.125vw,60px)] leading-[1.2] font-semibold tracking-[-0.035em] text-[#14153D]">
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
