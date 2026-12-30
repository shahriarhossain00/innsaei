"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ChevronIcon from "@/components/ui/ChevronIcon";
import { libreBaskervilleRegular, libreBaskervilleMedium } from "@/app/fonts";
import { withDefaults } from "@/services/api";

const defaultContent = {
  heading: "Creating",
  heading_italic: "Stronger Networks",
  description:
    "Innsaei continues to expand through strategic partnerships, collaborative meetings, and meaningful agreements with trusted brands and leading super shops.",
};

const defaultNetworks = [
  {
    image: "/images/brand-story/network-arogga.png",
    heading: "Celebrating 2 years success with Arogga",
    description:
      "Innsaei collaborates with Korean skincare researchers, visual artists, wellness creators, and beauty professionals",
  },
  {
    image: "/images/brand-story/network-partnership.png",
    heading: "Building stronger partnerships",
    description:
      "Innsaei continues to build meaningful relationships with trusted partners and leading retailers.",
  },
];

function SliderButton({ direction, onClick, disabled }) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      aria-label={isPrevious ? "Previous partnership" : "Next partnership"}
      onClick={onClick}
      disabled={disabled}
      className={`flex size-8 items-center justify-center rounded-full border border-[#1A1A1A] bg-white text-[#1A1A1A] xl:size-[52px] enabled:hover:border-[#00A14B] enabled:hover:bg-[#00A14B] enabled:hover:text-white enabled:hover:shadow-[0_7px_15px_rgba(0,161,75,0.4)] disabled:opacity-40 disabled:shadow-none ${
        isPrevious ? "" : "shadow-[0_7px_15px_rgba(0,161,75,0.4)]"
      }`}
    >
      <ChevronIcon
        className={`size-4 xl:size-[22px] ${isPrevious ? "rotate-90" : "-rotate-90"}`}
      />
    </button>
  );
}

function NetworkCard({ item, onOpen }) {
  return (
    <article className="w-[80%] shrink-0 snap-start md:w-[70%] xl:w-[37.5cqw]">
      <div className="concern-image relative aspect-square w-full overflow-hidden rounded-xl">
        <Image
          src={item.image}
          alt={item.heading}
          fill
          draggable={false}
          sizes="(min-width: 1920px) 600px, (min-width: 1280px) 31.25vw, 80vw"
          className="concern-zoom pointer-events-none select-none object-cover"
        />
      </div>

      <div className="mt-3 flex items-start justify-between gap-3 rounded-xl bg-white p-3 md:mt-1.5 md:p-2 xl:mt-4 xl:gap-5 xl:p-4">
        <div className="flex max-w-[485px] flex-col gap-2 xl:gap-[18px]">
          <h3
            className={`${libreBaskervilleMedium.className} text-base leading-[1.3] tracking-[-0.02em] text-[#1A1A1A] md:text-sm lg:text-lg xl:text-[clamp(18px,1.5cqw,24px)]`}
          >
            {item.heading}
          </h3>

          <p className="text-sm leading-5 tracking-[-0.02em] text-[#5B6A7E] md:max-xl:line-clamp-2 xl:text-base xl:leading-[26px]">
            {item.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpen}
          aria-label={"View " + item.heading}
          aria-haspopup="dialog"
          className="formula-pill flex size-8 shrink-0 items-center justify-center rounded-full bg-[#00A14B] xl:size-10 text-white hover:bg-[#007F3B]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="size-[18px] xl:size-[22px]"
          >
            <path
              d="M5 19L19 5M7 5H19V17"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </article>
  );
}

function NetworkPreview({ dialogRef, item }) {
  return (
    <dialog
      ref={dialogRef}
      aria-label={item?.heading || "Partnership image preview"}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close();
        }
      }}
      className="fixed inset-0 m-auto w-[90vw] max-w-[800px] overflow-hidden rounded-2xl bg-white p-3 backdrop:bg-black/60"
    >
      {item && (
        <div className="relative">
          <Image
            src={item.image}
            alt={item.heading}
            width={800}
            height={800}
            className="max-h-[80vh] w-full rounded-xl object-contain"
          />

          <button
            type="button"
            aria-label="Close image"
            onClick={() => dialogRef.current?.close()}
            className="formula-pill absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-white text-2xl text-black shadow-md hover:bg-[#009344] hover:text-white"
          >
            ×
          </button>
        </div>
      )}
    </dialog>
  );
}

export default function BrandStoryNetworksSection({ data, items = [] }) {
  const content = withDefaults(data, defaultContent);
  const networks = items.length > 0 ? items : defaultNetworks;

  const sliderRef = useRef(null);
  const dialogRef = useRef(null);
  const dragRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);

  function getSlideWidth() {
    const slider = sliderRef.current;

    if (!slider || networks.length < 2) return 0;

    return slider.children[1].offsetLeft - slider.children[0].offsetLeft;
  }

  function clampIndex(index) {
    return Math.max(0, Math.min(index, networks.length - 1));
  }

  function scrollToSlide(index) {
    const slider = sliderRef.current;

    if (!slider) return;

    const nextIndex = clampIndex(index);

    slider.scrollTo({
      left: nextIndex * getSlideWidth(),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  function handleScroll() {
    const slider = sliderRef.current;
    const slideWidth = getSlideWidth();

    if (!slider || !slideWidth) return;

    const index = Math.round(slider.scrollLeft / slideWidth);

    setActiveIndex(clampIndex(index));
  }

  function handlePointerDown(event) {
    if (
      event.pointerType !== "mouse" ||
      event.button !== 0 ||
      event.target.closest("button")
    ) {
      return;
    }

    const slider = sliderRef.current;

    if (!slider) return;

    dragRef.current = {
      startX: event.clientX,
      scrollLeft: slider.scrollLeft,
      index: activeIndex,
    };

    slider.setPointerCapture(event.pointerId);
    slider.style.scrollSnapType = "none";
    slider.style.cursor = "grabbing";
  }

  function handlePointerMove(event) {
    if (!dragRef.current) return;

    const distance = event.clientX - dragRef.current.startX;

    sliderRef.current.scrollLeft = dragRef.current.scrollLeft - distance;
  }

  function handlePointerUp(event) {
    if (!dragRef.current) return;

    const slider = sliderRef.current;
    const { startX, index } = dragRef.current;
    const distance = startX - event.clientX;

    dragRef.current = null;

    if (slider.hasPointerCapture(event.pointerId)) {
      slider.releasePointerCapture(event.pointerId);
    }

    slider.style.scrollSnapType = "";
    slider.style.cursor = "";

    const nextIndex =
      event.type !== "pointercancel" && Math.abs(distance) > 50
        ? index + Math.sign(distance)
        : index;

    scrollToSlide(nextIndex);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToSlide(activeIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  }

  function openImage(item) {
    setSelectedItem(item);
    dialogRef.current?.showModal();
  }

  return (
    <section className="relative w-full overflow-hidden bg-white pb-8 md:pb-14 xl:pb-[100px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -left-[10%] h-full w-[65%] bg-[radial-gradient(ellipse_at_center,rgba(231,248,238,0.6),transparent_72%)]"
      />

      <div className="site-container @container relative md:max-xl:w-[82.5%]">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[39%_minmax(0,1fr)] md:gap-[7%] xl:grid-cols-[38.6875%_minmax(0,1fr)] xl:gap-[7cqw]">
          <div className="flex flex-col items-start justify-between gap-6 md:h-full xl:h-[37.5cqw] xl:gap-10">
            <div className="flex flex-col items-start gap-3 xl:gap-6">
              <SectionHeading
                title={content.heading}
                accent={content.heading_italic}
                relaxed
                className="md:max-xl:whitespace-nowrap md:max-xl:[&>span:first-child]:text-2xl md:max-xl:[&>span:last-child]:text-[32px]"
              />

              <p className="max-w-[473px] text-sm leading-5 font-normal tracking-[-0.02em] text-[#2A313A] xl:text-[18px] xl:leading-[1.5] xl:tracking-[-0.03em]">
                {content.description}
              </p>
            </div>

            <div
              data-reveal
              className="hidden w-full items-center justify-between md:flex"
            >
              <div
                aria-live="polite"
                aria-atomic="true"
                className={`${libreBaskervilleRegular.className} text-base tracking-[-0.04em] text-[#2A313A] xl:text-[29px] xl:leading-[1.3333]`}
              >
                {activeIndex + 1}/ {networks.length}
              </div>

              <div className="flex items-center gap-3 xl:gap-[29px]">
                <SliderButton
                  direction="previous"
                  onClick={() => scrollToSlide(activeIndex - 1)}
                  disabled={activeIndex === 0}
                />

                <SliderButton
                  direction="next"
                  onClick={() => scrollToSlide(activeIndex + 1)}
                  disabled={activeIndex === networks.length - 1}
                />
              </div>
            </div>
          </div>

          <div
            data-reveal
            className="relative min-w-0 max-md:-mr-4 xl:w-[calc(100%+max(0px,(100vw-100cqw)/2))]"
          >
            <div
              ref={sliderRef}
              data-no-animation
              role="region"
              aria-label="Innsaei partnerships"
              aria-roledescription="carousel"
              tabIndex={0}
              onScroll={handleScroll}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              className="flex w-full cursor-grab snap-x snap-mandatory items-start gap-4 overflow-x-auto overscroll-x-contain select-none [scrollbar-width:none] xl:gap-[3cqw] [&::-webkit-scrollbar]:hidden"
            >
              {networks.map((item) => (
                <NetworkCard
                  key={item.image}
                  item={item}
                  onOpen={() => openImage(item)}
                />
              ))}

              <div
                aria-hidden="true"
                className="w-[calc(20%-16px)] shrink-0 md:w-[calc(30%-16px)] xl:w-[calc(100%-40.5cqw)]"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 z-10 hidden h-full w-12 bg-gradient-to-r from-transparent to-white md:block xl:h-[38.125cqw] xl:w-[10cqw]"
            />
          </div>
        </div>
      </div>

      <NetworkPreview dialogRef={dialogRef} item={selectedItem} />
    </section>
  );
}
