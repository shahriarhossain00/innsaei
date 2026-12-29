import Image from "next/image";
import { libreBaskerville, libreBaskervilleSemiBold } from "@/app/fonts";
import { getBrandIntroduction, withDefaults } from "@/services/api";

const defaultContent = {
  trust_title: "Trusted & Recommended",
  trust_subtitle: "by Dermatologist",
  badge_icon1: "/images/homepage/peta.png",
  badge_quote1: "“Tested for quality & safety \nNo harmful Ingredients Found”",
  badge_subtitle1: "100% Natural & Safe Ingredients",
  badge_icon2: "/images/homepage/korea-safety.png",
  badge_quote2: "“Best natural supplements on \nthe market”",
  badge_subtitle2: "Tested & Approved",
  partner_logo1: "/images/homepage/umra.png",
  partner_logo2: "/images/homepage/epa.png",
  partner_logo3: "/images/homepage/arise.png",
};

const badges = [
  { id: 1, width: 182, height: 110 },
  { id: 2, width: 266, height: 110 },
];

const partnerLogos = [
  { id: 1, width: 271, height: 65, opacity: "" },
  { id: 2, width: 181, height: 72, opacity: "opacity-[0.71]" },
  { id: 3, width: 166, height: 65, opacity: "" },
];

export default async function ClinicalProof() {
  const data = await getBrandIntroduction();
  const content = withDefaults(data, defaultContent);

  return (
    <section className="bg-[#FBFFF6] px-4 py-8 text-center md:px-6 xl:px-5 xl:py-12 tracking-[-0.02em]">
      <div className="mx-auto flex max-w-[1262px] flex-col items-center gap-7 xl:gap-20">
        <h2 className="text-base leading-[1.3] md:text-xl md:leading-[1.3] xl:text-[32px] xl:leading-[1.3] font-semibold text-[#14153D]">
          {content.trust_title}
          <span
            className={libreBaskerville.className + " block font-normal italic"}
          >
            {content.trust_subtitle}
          </span>
        </h2>

        <div className="flex w-full flex-col items-center gap-8 xl:gap-24">
          <div className="relative grid w-full grid-cols-2 justify-items-center gap-8 md:gap-12 xl:gap-x-[min(12.92vw,248px)] xl:gap-y-16">
            {badges.map(({ id, width, height }) => (
              <figure
                key={id}
                className="flex w-full max-w-[507px] flex-col items-center gap-4 xl:gap-12"
              >
                <Image
                  src={content["badge_icon" + id]}
                  alt=""
                  width={width}
                  height={height}
                  className="h-9 w-auto md:h-16 xl:h-[110px] object-contain"
                />

                <div className="flex flex-col items-center gap-2 md:gap-4">
                  <blockquote
                    className={
                      libreBaskervilleSemiBold.className +
                      " text-xs leading-[1.3] md:text-lg md:leading-[1.3] md:whitespace-pre-line xl:text-[30px] xl:leading-[1.3] font-semibold text-[#1A1A1A]"
                    }
                  >
                    {content["badge_quote" + id]}
                  </blockquote>

                  <p className="text-[10px] leading-4 xl:text-base xl:leading-[26px] font-normal text-[#2A313A]">
                    {content["badge_subtitle" + id]}
                  </p>
                </div>
              </figure>
            ))}

            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 h-full max-h-[212.8px] w-[0.8px] -translate-x-1/2 -translate-y-1/2 bg-[#B8BFCA] xl:h-[212.8px]"
            />
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-4 md:gap-8 xl:gap-[56.4px]">
            {partnerLogos.map(({ id, width, height, opacity }) => (
              <li key={id}>
                <Image
                  src={content["partner_logo" + id]}
                  alt=""
                  width={width}
                  height={height}
                  style={{ "--logo-width": width + "px" }}
                  className={
                    "h-[18px] w-auto object-contain md:h-8 xl:h-auto xl:w-(--logo-width) " +
                    opacity
                  }
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
