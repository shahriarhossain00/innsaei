import Link from "next/link";
import Image from "next/image";
import { libreBaskerville, libreBaskervilleRegular } from "@/app/fonts";

const stats = [
  {
    number: "1.3M",
    label: "Happy Customer",
    position: "",
  },
  {
    number: "100%",
    label: "Customer Satisfaction",
    position: "md:mt-[60px] xl:mt-[100px]",
  },
  {
    number: "100%",
    label: "Natural Ingredients",
    position: "md:mt-[120px] xl:mt-[200px]",
  },
];

const partners = [
  {
    name: "Chardike",
    image: "/logos/chardike_logo.png",
    width: 241,
    size: "w-[240.8px]",
  },
  {
    name: "Arogga",
    image: "/logos/arogga_logo.png",
    width: 96,
    size: "w-24",
  },
  {
    name: "Shopno",
    image: "/logos/shopno_logo.png",
    width: 91,
    size: "w-[91.4px]",
  },
  {
    name: "AKS Pharmacy",
    image: "/logos/aks_logo.png",
    width: 133,
    size: "w-[133.3px]",
  },
  {
    name: "Shajgoj",
    image: "/logos/shajgoj_logo.png",
    icon: "/logos/shajgoj_logo_small.png",
    width: 262,
    size: "w-[261.5px]",
  },
  {
    name: "Daraz",
    image: "/logos/daraz_logo.png",
    width: 132,
    size: "w-[132.4px]",
  },
];

const description =
  "Innsaei was born from a simple belief that everyone deserves skincare that is honest, effective, and kind to the earth.";

function StatCard({ number, label }) {
  return (
    <div
      data-reveal
      className="flex min-h-[320px] w-full flex-col items-center justify-center rounded-[24px] bg-gradient-to-b from-[#D8E0D8] to-white px-8 py-12 text-center xl:min-h-[389px] xl:px-[clamp(28px,3.2vw,61px)] xl:py-[84px]"
    >
      <div className="flex w-full max-w-[366px] flex-col items-center gap-8">
        <div className="flex flex-col items-center justify-center gap-6">
          <h3
            className={`${libreBaskervilleRegular.className} text-[48px] font-normal leading-[1.125] tracking-[-0.04em] text-[#004420] xl:text-[64px]`}
          >
            {number}
          </h3>

          <p className="text-[18px] leading-[27px] text-[#004420] xl:text-[22px]">
            <span aria-hidden="true" className="mr-2">
              •
            </span>
            {label}
          </p>
        </div>

        <p className="text-center text-[14px] leading-[1.25] text-[#475263] xl:text-[18px]">
          {description}
        </p>
      </div>
    </div>
  );
}

function StatsLeafDecoration() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-1/2 z-0 hidden aspect-[1869.5/559.7] w-[122%] max-w-[1869.5px] -translate-x-1/2 select-none bg-[#F8F8F8] md:block"
      style={{
        WebkitMaskImage: 'url("/images/brand-story/stats-leaf-decoration.svg")',
        maskImage: 'url("/images/brand-story/stats-leaf-decoration.svg")',
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
      }}
    />
  );
}

function FindUsOn() {
  return (
    <div className="relative z-10 mt-6 flex w-full flex-col items-center gap-6">
      <p className="text-center text-[18px] font-medium leading-7 tracking-[-0.02em] text-[#2A313A]">
        Find us on
      </p>

      <div className="flex w-full flex-wrap items-center justify-center gap-x-8 gap-y-6 2xl:gap-x-16">
        {partners.map((partner) => (
          <div
            key={partner.name}
            data-reveal
            className="brand-logo flex shrink-0 items-center gap-1"
          >
            {partner.icon && (
              <Image
                src={partner.icon}
                alt=""
                width={48}
                height={48}
                className="size-12 object-contain"
              />
            )}

            <Image
              src={partner.image}
              alt={partner.name}
              width={partner.width}
              height={48}
              className={`h-12 object-contain ${partner.size}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BrandStoryStatsSection() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16 md:py-20 xl:py-[100px]">
      <div className="site-container">
        <div className="relative z-10 flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between xl:gap-12">
          <div data-reveal className="max-w-[720px]">
            <h2 className="text-[clamp(28px,2.1vw,40px)] font-semibold leading-[1.15] tracking-[-0.04em] text-[#14153D]">
              We provide skincare products
            </h2>

            <p
              className={`${libreBaskerville.className} mt-1 text-[clamp(34px,2.6vw,50px)] italic leading-[1.15] tracking-[-0.04em] text-[#14153D]`}
            >
              your skin loves
            </p>
          </div>

          <div
            data-reveal
            className="flex max-w-[423px] flex-col items-start xl:items-end xl:text-right"
          >
            <p className="text-sm leading-6 tracking-[-0.02em] text-[#292929] md:text-base">
              {description}
            </p>

            <Link
              href="/contact-us"
              className="text-link mt-3 inline-flex items-center gap-2 border-b-2 border-current py-2 text-sm font-medium leading-none text-[#004420] no-underline"
            >
              Contact Us
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="relative isolate mx-auto mt-12 w-full max-w-[1531px] xl:mt-[60px]">
          <StatsLeafDecoration />

          <div className="relative z-10 grid grid-cols-1 items-start gap-5 md:grid-cols-3 xl:gap-8">
            {stats.map((item) => (
              <div key={item.label} className={`w-full ${item.position}`}>
                <StatCard number={item.number} label={item.label} />
              </div>
            ))}
          </div>
        </div>

        <FindUsOn />
      </div>
    </section>
  );
}
