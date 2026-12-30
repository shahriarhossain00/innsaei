"use client";

import Image from "next/image";
import { libreBaskerville } from "@/app/fonts";

const galleryItems = [
  {
    id: 1,
    mask: "/images/brand-story/hydration-mask.svg",
    labelClass: "bg-[#F284AE]",
    imagePosition: "left-0",
    labelPosition: "top-[53.5%] left-[10.5%] xl:top-[59.5%] xl:-left-[9%]",
  },
  {
    id: 2,
    mask: "/images/brand-story/skincare-mask.svg",
    labelClass: "bg-[#60C6FD]",
    imagePosition: "left-[24.23%]",
    labelPosition: "top-[21.6%] left-[3.2%] xl:top-[16.5%] xl:-left-[4%]",
  },
  {
    id: 3,
    mask: "/images/brand-story/movement-mask.svg",
    labelClass: "bg-[#CBBB1D]",
    imagePosition: "left-[48.47%]",
    labelPosition: "top-[74.7%] left-[5.6%] xl:top-[62%] xl:-left-[4.5%]",
  },
  {
    id: 4,
    mask: "/images/brand-story/preparation-mask.svg",
    labelClass: "bg-[#2FCD95]",
    imagePosition: "left-[72.71%]",
    labelPosition: "top-[28%] left-[4.6%] xl:top-[27%] xl:left-[3.5%]",
  },
];

function followMouse({ currentTarget, clientX, clientY, pointerType }) {
  if (pointerType === "touch") return;

  const { left, top, width, height } = currentTarget.getBoundingClientRect();

  currentTarget.style.setProperty("--mouse-x", (clientX - left) / width);
  currentTarget.style.setProperty("--mouse-y", (clientY - top) / height);
}

function stopFollowing({ currentTarget }) {
  currentTarget.style.removeProperty("--mouse-x");
  currentTarget.style.removeProperty("--mouse-y");
}

export default function BrandGallery({ content }) {
  return (
    <div
      data-no-animation
      onPointerMove={followMouse}
      onPointerLeave={stopFollowing}
      className="relative mx-auto mt-6 w-full md:mt-12 xl:mt-10 xl:w-[85%] xl:max-w-[995.1px]"
    >
      <div className="relative aspect-[995.1/320]">
        {galleryItems.map((item, index) => (
          <div
            key={item.id}
            className={`absolute top-0 h-full w-[27.29%] ${item.imagePosition}`}
          >
            <div
              className="hero-button relative size-full"
              style={{
                "--fade-delay": `${600 + index * 150}ms`,
              }}
            >
              <div
                className="mouse-tilt relative size-full overflow-hidden"
                style={{
                  "--center-x": 0.136 + index * 0.2423,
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
                  src={content["card_image" + item.id]}
                  alt={content["card_badge" + item.id]}
                  fill
                  sizes="(max-width: 1279px) 27vw, 272px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <span
              className={`${libreBaskerville.className} ${item.labelClass} ${item.labelPosition} floating-label absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap rounded-[32px] px-1.5 py-0.5 text-center text-[9px] font-normal italic leading-[1.3] tracking-[-0.02em] text-white md:px-2.5 md:py-1.5 md:text-sm lg:text-lg xl:px-4 xl:py-[10px] xl:text-[24px]`}
              style={{ "--i": index }}
            >
              {content["card_badge" + item.id]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
