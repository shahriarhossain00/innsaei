import Link from "next/link";
import Image from "next/image";
import { libreBaskerville, libreBaskervilleRegular } from "@/app/fonts";
import ExploreLink from "@/components/ui/ExploreLink";
import { getSkincareStats, withDefaults } from "@/services/api";

const defaultDescription =
  "Innsaei was born from a simple belief that everyone deserves skincare that is honest, effective, and kind to the earth.";

const defaultContent = {
  heading: "We provide skincare products",
  heading_italic: "your skin loves",
  top_description: defaultDescription,
  contact_text: "Contact Us",
  contact_link: "/contact",
  stat_value1: "1.3M",
  stat_label1: "Happy Customer",
  stat_description1: defaultDescription,
  stat_value2: "100%",
  stat_label2: "Customer Satisfaction",
  stat_description2: defaultDescription,
  stat_value3: "100%",
  stat_label3: "Natural Ingredients",
  stat_description3: defaultDescription,
};

const statPositions = [
  { id: 1, position: "" },
  { id: 2, position: "mt-8 md:mt-[6.4cqw] xl:mt-[100px]" },
  { id: 3, position: "mt-16 md:mt-[12.8cqw] xl:mt-[200px]" },
];

const partners = [
  {
    name: "Chardike",
    image: "/logos/chardike_logo.png",
    width: 241,
    size: "xl:w-[240.8px]",
  },
  {
    name: "Arogga",
    image: "/logos/arogga_logo.png",
    width: 96,
    size: "xl:w-24",
  },
  {
    name: "Shopno",
    image: "/logos/shopno_logo.png",
    width: 91,
    size: "xl:w-[91.4px]",
  },
  {
    name: "AKS Pharmacy",
    image: "/logos/aks_logo.png",
    width: 133,
    size: "xl:w-[133.3px]",
  },
  {
    name: "Shajgoj",
    image: "/logos/shajgoj_logo.png",
    icon: "/logos/shajgoj_logo_small.png",
    width: 262,
    size: "xl:w-[261.5px]",
  },
  {
    name: "Daraz",
    image: "/logos/daraz_logo.png",
    width: 132,
    size: "xl:w-[132.4px]",
  },
];

function StatCard({ number, label, description }) {
  return (
    <div
      data-reveal
      className="benefit flex w-full flex-col items-center justify-center rounded-xl bg-gradient-to-b from-[#D8E0D8] to-white px-2 py-4 text-center md:px-[3.5cqw] md:py-[3.8cqw] xl:min-h-[389px] xl:rounded-[24px] xl:px-[clamp(28px,3.2vw,61px)] xl:py-[84px]"
    >
      <div className="flex w-full max-w-[366px] flex-col items-center gap-3.5 xl:gap-8">
        <div className="flex flex-col items-center justify-center gap-2.5 xl:gap-6">
          <h3
            className={`${libreBaskervilleRegular.className} text-2xl leading-[1.125] font-normal tracking-[-0.04em] text-[#004420] md:text-[clamp(28px,4.2cqw,48px)] xl:text-[64px]`}
          >
            {number}
          </h3>

          <p className="text-xs leading-[1.15] text-[#004420] lg:text-base xl:text-[22px] xl:leading-[27px]">
            <span aria-hidden="true" className="mr-2 max-md:hidden">
              •
            </span>
            {label}
          </p>
        </div>

        <p className="hidden text-center text-[clamp(10px,1.45cqw,14px)] leading-[1.25] text-[#475263] md:block xl:text-[18px]">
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
      className="pointer-events-none absolute top-0 right-[-8%] z-0 aspect-[1869.5/559.7] w-[70%] max-w-[1869.5px] bg-[#F8F8F8] select-none xl:right-auto xl:left-1/2 xl:w-[122%] xl:-translate-x-1/2"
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
    <div className="relative z-10 mt-9 flex w-full flex-col items-center gap-2 md:mt-3 xl:mt-6 xl:gap-6">
      <p className="text-center text-xs leading-5 tracking-[-0.02em] text-[#2A313A] xl:text-[18px] xl:leading-7 xl:font-medium">
        Find us on
      </p>

      <div
        data-reveal
        className="no-scrollbar -my-3 w-full overflow-x-auto py-3 xl:overflow-visible"
      >
        <div className="mx-auto flex w-max items-center gap-8 xl:w-full xl:flex-wrap xl:justify-center xl:gap-y-6 2xl:gap-x-16">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="brand-logo flex shrink-0 items-center gap-1"
            >
              {partner.icon && (
                <Image
                  src={partner.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="size-6 object-contain xl:size-12"
                />
              )}

              <Image
                src={partner.image}
                alt={partner.name}
                width={partner.width}
                height={48}
                className={`h-6 w-auto object-contain xl:h-12 ${partner.size}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default async function BrandStoryStatsSection() {
  const data = await getSkincareStats();
  const content = withDefaults(data, defaultContent);

  return (
    <section className="relative w-full overflow-hidden bg-white pt-6 pb-5 md:pt-8 md:pb-12 xl:py-[100px]">
      <div className="site-container">
        <div className="relative z-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between xl:gap-12">
          <div
            data-reveal
            className="md:max-w-[310px] lg:max-w-none xl:max-w-[720px]"
          >
            <h2 className="text-2xl leading-[1.3] font-semibold tracking-[-0.02em] text-[#14153D] md:text-[32px] md:leading-[1.3] xl:text-[clamp(28px,2.1vw,40px)] xl:leading-[1.15] xl:tracking-[-0.04em]">
              {content.heading}
            </h2>

            <p
              className={
                libreBaskerville.className +
                " text-[28px] leading-[1.3] text-[#14153D] italic md:text-4xl md:leading-[1.3] xl:mt-1 xl:text-[clamp(34px,2.6vw,50px)] xl:leading-[1.15] xl:tracking-[-0.04em]"
              }
            >
              {content.heading_italic}
            </p>
          </div>

          <div
            data-reveal
            className="flex flex-col items-start md:max-w-[274px] md:items-end md:text-right xl:max-w-[423px]"
          >
            <p className="text-sm leading-5 tracking-[-0.02em] text-[#292929] xl:text-base xl:leading-6">
              {content.top_description}
            </p>

            <ExploreLink className="mt-3 md:mt-1.5 xl:hidden" />

            <Link
              href={content.contact_link}
              className="text-link mt-3 hidden xl:inline-flex items-center gap-2 border-b-2 border-current py-2 text-sm font-medium leading-none text-[#004420] no-underline"
            >
              {content.contact_text}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="relative isolate @container mx-auto mt-6 w-full max-w-[1531px] xl:mt-[60px]">
          <StatsLeafDecoration />

          <div className="relative z-10 grid grid-cols-3 items-start gap-3 px-1 md:gap-[2cqw] md:px-[4cqw] xl:gap-8 xl:px-0">
            {statPositions.map(({ id, position }) => (
              <div key={id} className={"w-full " + position}>
                <StatCard
                  number={content["stat_value" + id]}
                  label={content["stat_label" + id]}
                  description={content["stat_description" + id]}
                />
              </div>
            ))}
          </div>
        </div>

        <FindUsOn />
      </div>
    </section>
  );
}
