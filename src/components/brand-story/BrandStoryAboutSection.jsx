import Image from "next/image";
import { libreBaskerville } from "@/app/fonts";
import { getOurStory, withDefaults } from "@/services/api";

const cardDescription =
  "Innsaei is a Bangladeshi skincare brand committed to making skincare simple, effective, and accessible for everyone. Crafted with advanced Korean formulations and manufactured locally in Bangladesh, our products are designed to address your skincare needs while fitting seamlessly into your daily routine.";

const defaultContent = {
  heading: "The story",
  heading_italic: "behind innsaei",
  description:
    "Innsaei is a Bangladeshi skincare brand committed to making skincare simple, effective, and accessible for everyone. Crafted with advanced Korean formulations",
  main_image: "/images/brand-story/story-products.png",
  overlay_image: "/images/brand-story/story-portrait.png",
  card_icon1: "/images/brand-story/mission-goal.svg",
  card_title1: "Our Mission",
  card_description1: cardDescription,
  card_icon2: "/images/brand-story/vision-trophy.svg",
  card_title2: "Our Vision",
  card_description2: cardDescription,
};

const storyItems = [
  { id: 1, variant: "mission" },
  { id: 2, variant: "vision" },
];

function StoryImages({ content }) {
  return (
    <div className="relative aspect-[730/814] w-full max-md:ml-auto max-md:w-[92%] xl:min-w-0 xl:flex-[0_1_730px]">
      <div
        data-reveal
        className="concern-image absolute top-0 left-0 z-0 h-full w-[89.2%] overflow-hidden rounded-2xl md:rounded-[30px] xl:rounded-[64px]"
      >
        <Image
          src={content.main_image}
          alt="Innsaei skincare products"
          fill
          sizes="(min-width: 1700px) 651px, (min-width: 1280px) 45vw, 90vw"
          className="concern-zoom object-cover"
        />
      </div>

      <div
        data-reveal
        className="concern-image absolute top-[22.97%] left-[41.37%] z-10 h-[70.52%] w-[58.63%] overflow-hidden rounded-xl md:rounded-[26px] xl:rounded-[54.88px]"
      >
        <Image
          src={content.overlay_image}
          alt="Woman enjoying skincare"
          fill
          sizes="(min-width: 1700px) 428px, (min-width: 1280px) 30vw, 60vw"
          className="concern-zoom object-cover"
        />
      </div>
    </div>
  );
}

function MissionVisionItem({ title, icon, description, variant }) {
  const isMission = variant === "mission";

  return (
    <div
      data-reveal
      className={`benefit relative w-full pt-8 md:pt-10 ${
        isMission
          ? "xl:min-h-[216px] xl:pt-[60px]"
          : "xl:min-h-[212px] xl:pt-[56px]"
      }`}
    >
      <Image
        src={icon}
        alt=""
        aria-hidden="true"
        width={isMission ? 47 : 49}
        height={isMission ? 47 : 49}
        className={`absolute top-0 left-1.5 size-6 md:left-3 md:size-[30px] ${
          isMission
            ? "xl:left-[16px] xl:size-[47px]"
            : "xl:left-[18px] xl:size-[49px]"
        }`}
      />

      <div className="flex items-stretch gap-1.5 md:gap-2 xl:gap-[14px]">
        <div
          aria-hidden="true"
          className="relative w-0.5 shrink-0 bg-[#CFD4DB] before:absolute before:top-0 before:left-0 before:h-4 before:w-full xl:min-h-[156px] xl:w-1 xl:before:h-7 before:bg-[#005929]"
        />

        <div className="flex min-w-0 flex-1 flex-col gap-2 xl:gap-4">
          <h3 className="text-base leading-4 font-medium italic tracking-[-0.02em] text-[#14153D] xl:text-[24px] xl:leading-[28px]">
            {title}
          </h3>

          <p className="text-sm leading-5 tracking-[-0.02em] text-[#475263] xl:text-[18px] xl:leading-[28px]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default async function BrandStoryAboutSection() {
  const data = await getOurStory();
  const content = withDefaults(data, defaultContent);
  return (
    <section className="relative w-full bg-[#FBFFF6] px-4 py-8 md:px-6 md:py-12 xl:px-8 xl:py-16 2xl:px-0 2xl:py-[100px]">
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-[56fr_44fr] items-center gap-4 rounded-xl bg-white p-3 md:grid-cols-[350fr_322fr] md:gap-y-8 md:rounded-2xl md:p-6 xl:flex xl:justify-between xl:gap-5 xl:rounded-[32px] xl:p-10 2xl:min-h-[952px] 2xl:p-16">
        <StoryImages content={content} />

        <div className="contents xl:flex xl:w-full xl:flex-[0_1_685px] xl:flex-col xl:items-start xl:gap-[80px]">
          <div className="contents md:flex md:w-full md:flex-col md:items-start md:gap-3 md:pl-[42px] xl:gap-6 xl:pl-0">
            <div data-reveal className="flex flex-col items-start">
              <h2 className="text-2xl leading-[1.3] font-semibold tracking-[-0.02em] text-[#14153D] md:text-[32px] md:leading-[1.3] xl:text-[clamp(36px,3.125vw,60px)]">
                {content.heading}
              </h2>

              <p
                className={`${libreBaskerville.className} text-[28px] leading-[1.3] text-[#14153D] italic md:text-4xl md:leading-[1.3] xl:text-[clamp(38px,3.75vw,72px)]`}
              >
                {content.heading_italic}
              </p>
            </div>

            <p className="w-full text-sm leading-5 tracking-[-0.02em] text-[#2A313A] max-md:col-span-2 xl:text-[18px] xl:leading-[28px]">
              {content.description}
            </p>
          </div>

          <div className="col-span-2 mt-2 grid w-full gap-5 md:mt-0 md:grid-cols-2 md:gap-[30px] xl:flex xl:flex-col xl:gap-16">
            {storyItems.map(({ id, variant }) => (
              <MissionVisionItem
                key={id}
                title={content["card_title" + id]}
                icon={content["card_icon" + id]}
                description={content["card_description" + id]}
                variant={variant}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
