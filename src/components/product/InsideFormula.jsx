import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  "Daily Sun Protection",
  "Lightweight Non-Sticky Feel",
  "No Heavy White Cast",
  "Skin-Comfort Formula",
  "Made for Humid Days",
  "Easy Routine Fit",
];

function PlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-3 shrink-0 md:size-4 xl:size-[1.75cqw]"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 8v8M8 12h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function InsideFormula() {
  return (
    <section className="py-8 md:bg-white md:py-12 xl:py-0">
      <div className="site-container @container md:max-xl:max-w-[calc(100%-128px)]">
        <div className="flex flex-col gap-6 xl:gap-[3cqw] xl:py-[5cqw]">
          <SectionHeading
            title="Inside the Formula"
            accent="Beyond the Freshness"
            className="text-center"
          />

          <div
            data-reveal
            className="@container relative aspect-[361/234] overflow-hidden rounded-xl md:aspect-[1600/907] md:rounded-2xl xl:rounded-[2cqw]"
          >
            <Image
              src="/images/product-details/formula-background.png"
              alt=""
              fill
              sizes="(min-width: 1280px) 84vw, 100vw"
              className="object-cover"
            />

            <Image
              src="/images/product-details/formula-products.png"
              alt="Morecore skincare serum and sunscreen"
              width={1691}
              height={1745}
              sizes="(min-width: 768px) 46vw, 55vw"
              className="absolute top-[-4%] left-[23%] h-auto w-[53%] md:top-[2.2%] md:left-[42.4%] md:w-[52.8%]"
            />

            <ul className="no-scrollbar absolute inset-x-0 bottom-[12%] flex gap-2 overflow-x-auto px-4 md:inset-x-auto md:inset-y-0 md:left-[5%] md:flex-col md:items-start md:justify-center md:gap-[1.9cqw] md:overflow-visible md:px-0 xl:left-[4cqw] xl:gap-[2cqw]">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="formula-pill flex h-5 shrink-0 items-center gap-1 rounded-full bg-white px-2 text-[10px] font-medium tracking-[-0.02em] text-[#292929] shadow-[0_2px_10px_rgba(0,0,0,0.08)] md:h-[4.2cqw] md:gap-1.5 md:text-[max(1.5cqw,12px)] xl:h-[4cqw] xl:gap-[0.75cqw] xl:px-[1cqw] xl:text-[1.5cqw]"
                >
                  <PlusIcon />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
