import Image from "next/image";
import { libreBaskerville } from "@/app/fonts";

const description =
  "Innsaei is a Bangladeshi skincare brand committed to making skincare simple, effective, and accessible for everyone. Crafted with advanced Korean formulations and manufactured locally in Bangladesh, our products are designed to address your skincare needs while fitting seamlessly into your daily routine.";

const storyItems = [
  {
    title: "Our Mission",
    icon: "/images/brand-story/mission-goal.svg",
    variant: "mission",
  },
  {
    title: "Our Vision",
    icon: "/images/brand-story/vision-trophy.svg",
    variant: "vision",
  },
];

function StoryImages() {
  return (
    <div className="relative aspect-[730/814] w-full xl:min-w-0 xl:flex-[0_1_730px]">
      <div
        data-reveal
        className="concern-image absolute top-0 left-0 z-0 h-full w-[89.2%] overflow-hidden rounded-[64px]"
      >
        <Image
          src="/images/brand-story/story-products.png"
          alt="Innsaei skincare products"
          fill
          sizes="(min-width: 1700px) 651px, (min-width: 1280px) 45vw, 90vw"
          className="concern-zoom object-cover"
        />
      </div>

      <div
        data-reveal
        className="concern-image absolute top-[22.97%] left-[41.37%] z-10 h-[70.52%] w-[58.63%] overflow-hidden rounded-[54.88px]"
      >
        <Image
          src="/images/brand-story/story-portrait.png"
          alt="Woman enjoying skincare"
          fill
          sizes="(min-width: 1700px) 428px, (min-width: 1280px) 30vw, 60vw"
          className="concern-zoom object-cover"
        />
      </div>
    </div>
  );
}

function MissionVisionItem({ title, icon, variant }) {
  const isMission = variant === "mission";

  return (
    <div
      data-reveal
      className={`benefit relative w-full ${
        isMission ? "min-h-[216px] pt-[60px]" : "min-h-[212px] pt-[56px]"
      }`}
    >
      <Image
        src={icon}
        alt=""
        aria-hidden="true"
        width={isMission ? 47 : 49}
        height={isMission ? 47 : 49}
        className={`absolute top-0 ${
          isMission ? "left-[16px]" : "left-[18px]"
        }`}
      />

      <div className="flex items-stretch gap-[14px]">
        <div
          aria-hidden="true"
          className="relative min-h-[156px] w-1 shrink-0 bg-[#CFD4DB] before:absolute before:top-0 before:left-0 before:h-7 before:w-1 before:bg-[#005929]"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <h3 className="text-[24px] font-medium italic leading-[28px] tracking-[-0.02em] text-[#14153D]">
            {title}
          </h3>

          <p className="text-[18px] leading-[28px] tracking-[-0.02em] text-[#475263]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function BrandStoryAboutSection() {
  return (
    <section className="relative w-full bg-[#FBFFF6] px-4 py-12 md:px-8 md:py-16 2xl:px-0 2xl:py-[100px]">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center justify-between gap-12 rounded-[32px] bg-white p-6 md:p-10 xl:flex-row xl:gap-5 2xl:min-h-[952px] 2xl:p-16">
        <StoryImages />

        <div className="flex w-full flex-col items-start gap-12 xl:flex-[0_1_685px] xl:gap-[80px]">
          <div className="flex w-full flex-col items-start gap-6">
            <div data-reveal className="flex flex-col items-start">
              <h2 className="text-[clamp(36px,3.125vw,60px)] font-semibold leading-[1.3] tracking-[-0.02em] text-[#14153D]">
                The story
              </h2>

              <p
                className={`${libreBaskerville.className} text-[clamp(38px,3.75vw,72px)] italic leading-[1.3] text-[#14153D]`}
              >
                behind innsaei
              </p>
            </div>

            <p className="w-full text-[18px] leading-[28px] tracking-[-0.02em] text-[#2A313A]">
              Innsaei is a Bangladeshi skincare brand committed to making
              skincare simple, effective, and accessible for everyone. Crafted
              with advanced Korean formulations
            </p>
          </div>

          <div className="flex w-full flex-col gap-16">
            {storyItems.map((item) => (
              <MissionVisionItem
                key={item.variant}
                title={item.title}
                icon={item.icon}
                variant={item.variant}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
