import Image from "next/image";
import { libreBaskervilleSemiBold } from "@/app/fonts";
import ExploreLink from "@/components/ui/ExploreLink";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  "Skin Research",
  "Ingredient\nSelection",
  "Formula Design",
  "Texture Testing",
  "Quality Check",
  "Daily Protection",
];

const benefits = [
  {
    title: "Hydration",
    icon: "/icons/hydration.svg",
    description: "Supporting long-lasting moisture and skin comfort.",
  },
  {
    title: "Barrier Care",
    icon: "/icons/barrier-care.svg",
    description: "Helping skin stay balanced, protected and healthy.",
  },
  {
    title: "Gentle Formulas",
    icon: "/icons/gentle-formulas.svg",
    description: "Designed for comfortable everyday use.",
  },
  {
    title: "Skin Balance",
    icon: "/icons/skin-balance.svg",
    description: "Formulations that support smoother, healthier-looking skin.",
  },
  {
    title: "Everyday Simplicity",
    icon: "/icons/everyday-simplicity.svg",
    description: "Easy to use skincare without unnecessary complexity.",
  },
];

export default function ThoughtfulCare() {
  return (
    <section>
      <div className="site-container @container">
        <div className="py-8 xl:pt-[11cqw] xl:pb-[8.5cqw]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              title="Thoughtfully Developed"
              accent="For Everyday Sun Care"
            />

            <p className="hidden w-[252px] text-right text-xs leading-4 tracking-[-0.02em] text-[#2A313A] md:block xl:w-[32cqw] xl:text-[1.125cqw] xl:leading-[1.3]">
              A lightweight protective mist infused with refreshing botanical
              extracts to help keep hair feeling cool, soft, and beautifully
              revitalized throughout the day—especially after sun exposure and
              outdoor moments.
            </p>

            <div className="flex flex-col items-start gap-3 md:hidden">
              <p className="text-sm leading-[22px] tracking-[-0.02em] text-[#2A313A]">
                Everyday skincare made with premium
                <br />
                Ingredients for soft, fresh, &amp; healthy-looking skin
              </p>

              <ExploreLink />
            </div>
          </div>

          <ol className="mx-2 mt-7 grid grid-cols-6 gap-px md:mx-7 md:mt-14 md:gap-0.5 xl:mx-0 xl:mt-[7.2cqw] xl:gap-[0.4cqw]">
            {steps.map((step, index) => (
              <li
                key={step}
                data-reveal
                data-reveal-delay={index * 1000}
                className="process-step flex aspect-[1/2] items-center justify-center rounded-r-full border border-[#004420] bg-white pr-[10%] text-center text-[8px] whitespace-pre-line leading-[1.3] font-semibold tracking-[-0.02em] text-[#004420] shadow-[0_12px_24px_rgba(0,68,32,0.1)] md:border-2 md:text-[1.4cqw] xl:border-4 xl:text-[1.5cqw]"
              >
                {step}
              </li>
            ))}
          </ol>

          <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-7 text-center md:mt-10 md:grid-cols-5 md:gap-4 xl:mt-[11cqw] xl:gap-[2cqw]">
            {benefits.map(({ title, icon, description }) => (
              <li
                key={title}
                className="benefit flex flex-col items-center gap-1 text-[#1A1A1A] max-md:last:hidden xl:gap-[0.5cqw]"
              >
                <Image
                  src={icon}
                  alt=""
                  width={64}
                  height={64}
                  className="size-6 xl:mb-[0.5cqw] xl:size-[4cqw]"
                />

                <h3
                  className={`${libreBaskervilleSemiBold.className} text-xs leading-[1.3] tracking-[-0.02em] whitespace-nowrap xl:text-[1.5cqw]`}
                >
                  {title}
                </h3>

                <p className="max-w-[164px] text-[10px] leading-3 tracking-[-0.02em] md:max-w-none xl:max-w-[17cqw] xl:text-[1.125cqw] xl:leading-[1.4]">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
