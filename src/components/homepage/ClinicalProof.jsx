import Image from "next/image";
import { libreBaskerville, libreBaskervilleSemiBold } from "@/app/fonts";

const certifications = [
  {
    id: 1,
    image: "/images/homepage/peta.png",
    alt: "PETA Cruelty-Free and Vegan",
    width: 182,
    height: 110,
    quote: (
      <>
        “Tested for quality & safety <br className="hidden md:block" />
        No harmful Ingredients Found”
      </>
    ),
    description: "100% Natural & Safe Ingredients",
  },
  {
    id: 2,
    image: "/images/homepage/korea-safety.png",
    alt: "Korea Safety Certification",
    width: 266,
    height: 110,
    quote: (
      <>
        “Best natural supplements on <br className="hidden md:block" />
        the market”
      </>
    ),
    description: "Tested & Approved",
  },
];

const partnerLogos = [
  {
    id: 1,
    image: "/images/homepage/umra.png",
    alt: "UMRA",
    width: 271,
    height: 65,
  },
  {
    id: 2,
    image: "/images/homepage/epa.png",
    alt: "EPA",
    width: 181,
    height: 72,
    className: "opacity-[0.71]",
  },
  {
    id: 3,
    image: "/images/homepage/arise.png",
    alt: "ARISE",
    width: 166,
    height: 65,
  },
];

export default function ClinicalProof() {
  return (
    <section className="bg-[#FBFFF6] px-4 py-8 text-center md:px-6 xl:px-5 xl:py-12 tracking-[-0.02em]">
      <div className="mx-auto flex max-w-[1262px] flex-col items-center gap-7 xl:gap-20">
        <h2 className="text-base leading-[1.3] md:text-xl md:leading-[1.3] xl:text-[32px] xl:leading-[1.3] font-semibold text-[#14153D]">
          Trusted & Recommended
          <span
            className={`${libreBaskerville.className} block font-normal italic`}
          >
            by Dermatologists
          </span>
        </h2>

        <div className="flex w-full flex-col items-center gap-8 xl:gap-24">
          <div className="relative grid w-full grid-cols-2 justify-items-center gap-8 md:gap-12 xl:gap-x-[min(12.92vw,248px)] xl:gap-y-16">
            {certifications.map(
              ({ id, image, alt, width, height, quote, description }) => (
                <figure
                  key={id}
                  className="flex w-full max-w-[507px] flex-col items-center gap-4 xl:gap-12"
                >
                  <Image
                    src={image}
                    alt={alt}
                    width={width}
                    height={height}
                    className="h-9 w-auto md:h-16 xl:h-[110px] object-contain"
                  />

                  <div className="flex flex-col items-center gap-2 md:gap-4">
                    <blockquote
                      className={`${libreBaskervilleSemiBold.className} text-xs leading-[1.3] md:text-lg md:leading-[1.3] xl:text-[30px] xl:leading-[1.3] font-semibold text-[#1A1A1A]`}
                    >
                      {quote}
                    </blockquote>

                    <p className="text-[10px] leading-4 xl:text-base xl:leading-[26px] font-normal text-[#2A313A]">
                      {description}
                    </p>
                  </div>
                </figure>
              ),
            )}

            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 h-full max-h-[212.8px] w-[0.8px] -translate-x-1/2 -translate-y-1/2 bg-[#B8BFCA] xl:h-[212.8px]"
            />
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-4 md:gap-8 xl:gap-[56.4px]">
            {partnerLogos.map(
              ({ id, image, alt, width, height, className }) => (
                <li key={id}>
                  <Image
                    src={image}
                    alt={alt}
                    width={width}
                    height={height}
                    style={{ "--logo-width": `${width}px` }}
                    className={`h-[18px] w-auto object-contain md:h-8 xl:h-auto xl:w-(--logo-width) ${className ?? ""}`}
                  />
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
