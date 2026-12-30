"use client";

import Image from "next/image";
import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";

const defaultDescription =
  "Helps protect your skin from everyday sun exposure while keeping your routine simple and comfortable.";

const defaultFeatures = [
  "Daily Sun Protection",
  "Lightweight Non-Sticky Feel",
  "No Heavy White Cast",
  "Skin-Comfort Formula",
  "Made for Humid Days",
  "Easy Routine Fit",
].map((title) => ({ title, desc: defaultDescription }));

const featureImages = [
  {
    src: "/images/product-details/formula-face.png",
    alt: "Smiling woman with a sun drawn in sunscreen on her cheek",
    className: "right-[3.2%] w-[72.4%]",
  },
  {
    src: "/images/product-details/formula-hand.png",
    alt: "Cream being applied to the back of a hand",
    className: "right-[2.3%] w-[66.8%]",
  },
];

const iconPaths = {
  plus: "M12 8v8M8 12h8",
  up: "m7 14 5-5 5 5",
  down: "m7 10 5 5 5-5",
  close: "m6 6 12 12M18 6 6 18",
};

function Icon({ name, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {name === "plus" && <circle cx="12" cy="12" r="9" />}
      <path d={iconPaths[name]} />
    </svg>
  );
}

function FeatureItem({ title, description, isOpen, onOpen }) {
  function handleClick({ currentTarget }) {
    const item = currentTarget.parentElement;

    item.parentElement.scrollTo({
      left: item.offsetLeft - 16,
      behavior: "smooth",
    });

    onOpen();
  }

  return (
    <li
      data-open={isOpen}
      className="formula-pill shrink-0 snap-start scroll-ml-4 rounded-[10px] bg-white text-[#292929] shadow-[0_2px_10px_rgba(0,0,0,0.08)] data-[open=true]:scale-100 md:rounded-[2.1cqw] md:data-[open=true]:rounded-[1.25cqw] xl:rounded-[2cqw]"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={handleClick}
        data-open={isOpen}
        className="flex h-5 items-center gap-1 px-2 text-[10px] font-medium tracking-[-0.02em] whitespace-nowrap data-[open=true]:pt-1.5 md:h-[4.2cqw] md:gap-1.5 md:text-[max(1.5cqw,12px)] md:data-[open=true]:pt-[1cqw] xl:h-[4cqw] xl:gap-[0.75cqw] xl:px-[1cqw] xl:text-[1.5cqw]"
      >
        {!isOpen && (
          <Icon
            name="plus"
            className="size-3 shrink-0 md:size-4 xl:size-[1.75cqw]"
          />
        )}
        {title}
      </button>

      <div
        data-open={isOpen}
        className="formula-details [--details-width:190px] md:[--details-width:34cqw] xl:[--details-width:29cqw]"
      >
        <div>
          <p className="w-(--details-width) px-2 pb-2 text-[10px] leading-[14px] tracking-[-0.02em] text-[#475263] md:pb-[1.2cqw] md:text-[max(1.3cqw,11px)] md:leading-[1.45] xl:px-[1cqw] xl:text-[1.3cqw]">
            {description}
          </p>
        </div>
      </div>
    </li>
  );
}

function FeatureControls({ activeIndex, total, onChange }) {
  const buttons = [
    { name: "up", label: "Previous feature", index: activeIndex - 1 },
    { name: "down", label: "Next feature", index: activeIndex + 1 },
  ];

  return (
    <div className="popup absolute top-1/2 left-[2.5cqw] hidden -translate-y-1/2 flex-col gap-[1.4cqw] md:flex xl:left-[4cqw]">
      {buttons.map(({ name, label, index }) => (
        <button
          key={name}
          type="button"
          aria-label={label}
          disabled={index < 0 || index >= total}
          onClick={() => onChange(index)}
          className="flex size-6 items-center justify-center rounded-full bg-white text-[#292929] shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-opacity duration-300 disabled:opacity-40 xl:size-[3cqw]"
        >
          <Icon name={name} className="size-4 xl:size-[1.75cqw]" />
        </button>
      ))}
    </div>
  );
}

export default function InsideFormula({ data, benefits = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;
  const features = benefits.length > 0 ? benefits : defaultFeatures;

  return (
    <section className="py-8 md:bg-white md:py-12 xl:py-0">
      <div className="site-container @container md:max-xl:max-w-[calc(100%-128px)]">
        <div className="flex flex-col gap-6 xl:gap-[3cqw] xl:py-[5cqw]">
          <SectionHeading
            title={data?.title || "Inside the Formula"}
            accent={data?.subtitle || "Beyond the Freshness"}
            className="text-center"
          />

          <div
            data-reveal
            className="@container relative aspect-[361/234] overflow-hidden rounded-xl md:aspect-[1600/907] md:rounded-2xl xl:rounded-[2cqw]"
          >
            <Image
              src={
                data?.background_image ||
                "/images/product-details/formula-background.png"
              }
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
              data-visible={!isOpen}
              className="formula-image absolute top-[-4%] left-[23%] h-auto w-[53%] md:top-[2.2%] md:left-[42.4%] md:w-[52.8%]"
            />

            {featureImages.map(({ src, alt, className }, index) => (
              <div
                key={src}
                data-visible={
                  isOpen && activeIndex % featureImages.length === index
                }
                className={["formula-image absolute inset-y-0", className].join(
                  " ",
                )}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 1280px) 61vw, 73vw"
                  className="object-contain object-bottom"
                />
              </div>
            ))}

            <ul
              data-open={isOpen}
              className="no-scrollbar absolute inset-x-0 bottom-[12%] flex snap-x snap-mandatory items-end gap-2 overflow-x-auto px-4 transition-transform duration-500 md:inset-x-auto md:inset-y-0 md:left-[5%] md:flex-col md:items-start md:justify-center md:gap-[1.9cqw] md:overflow-visible md:px-0 md:data-[open=true]:translate-x-[4cqw] xl:left-[4cqw] xl:gap-[2cqw] xl:data-[open=true]:translate-x-[5cqw]"
            >
              {features.map(({ title, desc }, index) => (
                <FeatureItem
                  key={title}
                  title={title}
                  description={desc}
                  isOpen={activeIndex === index}
                  onOpen={() => setActiveIndex(index)}
                />
              ))}
            </ul>

            {isOpen && (
              <>
                <FeatureControls
                  activeIndex={activeIndex}
                  total={features.length}
                  onChange={setActiveIndex}
                />

                <button
                  type="button"
                  aria-label="Close feature details"
                  onClick={() => setActiveIndex(null)}
                  className="popup absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-white/70 text-[#292929] transition-colors duration-300 hover:bg-white md:top-[2.5cqw] md:right-[2.3cqw] xl:size-[2.5cqw]"
                >
                  <Icon name="close" className="size-4 xl:size-[1.75cqw]" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
