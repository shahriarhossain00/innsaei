"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { libreBaskervilleRegular, libreBaskervilleMedium } from "@/app/fonts";

const networks = [
  {
    image: "/images/brand-story/network-arogga.png",
    title: "Celebrating 2 years success with Arogga",
    description:
      "Innsaei collaborates with Korean skincare researchers, visual artists, wellness creators, and beauty professionals",
    alt: "Innsaei celebrating its partnership with Arogga",
  },
  {
    image: "/images/brand-story/network-partnership.png",
    title: "Building stronger partnerships",
    description:
      "Innsaei continues to build meaningful relationships with trusted partners and leading retailers.",
    alt: "Innsaei business partnership meeting",
  },
];

function ChevronIcon({ direction }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={direction === "left" ? "rotate-180" : ""}
    >
      <path
        d="M9 6L15 12L9 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NetworkCard({ item, onOpen }) {
  return (
    <article className="w-[82%] shrink-0 snap-start md:w-[65%] xl:w-[37.5cqw]">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          draggable={false}
          sizes="(min-width: 1920px) 600px, (min-width: 1280px) 31.25vw, 80vw"
          className="pointer-events-none select-none object-cover"
        />
      </div>

      <div className="mt-4 flex items-start justify-between gap-5 rounded-xl bg-white p-4">
        <div className="flex max-w-[485px] flex-col gap-[18px]">
          <h3
            className={`${libreBaskervilleMedium.className} text-lg leading-[1.3] tracking-[-0.02em] text-[#1A1A1A] xl:text-[clamp(18px,1.5cqw,24px)]`}
          >
            {item.title}
          </h3>

          <p className="text-sm leading-[26px] tracking-[-0.02em] text-[#5B6A7E] xl:text-base">
            {item.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpen}
          aria-label={`View ${item.title}`}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#00A14B] text-white transition-all duration-300 hover:scale-105 hover:bg-[#007F3B]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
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

export default function BrandStoryNetworksSection() {
  const sliderRef = useRef(null);
  const dialogRef = useRef(null);
  const dragRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);

  function getSlideWidth() {
    const slider = sliderRef.current;

    if (!slider || slider.children.length < 2) return 0;

    return slider.children[1].offsetLeft - slider.children[0].offsetLeft;
  }

  function scrollToSlide(index) {
    const slider = sliderRef.current;

    if (!slider) return;

    const nextIndex = Math.max(0, Math.min(index, networks.length - 1));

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

    setActiveIndex(Math.max(0, Math.min(index, networks.length - 1)));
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
      Math.abs(distance) > 50 ? index + Math.sign(distance) : index;

    scrollToSlide(nextIndex);
  }

  function openImage(item) {
    setSelectedItem(item);
    dialogRef.current?.showModal();
  }

  return (
    <section className="relative w-full overflow-hidden bg-white pb-20 xl:pb-[100px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] top-0 h-full w-[65%] bg-[radial-gradient(ellipse_at_center,rgba(231,248,238,0.6),transparent_72%)]"
      />

      <div className="site-container relative @container">
        <div className="grid grid-cols-1 items-start gap-12 xl:grid-cols-[38.6875%_minmax(0,1fr)] xl:gap-[7cqw]">
          <div className="flex flex-col items-start justify-between gap-10 xl:h-[37.5cqw]">
            <div className="flex flex-col items-start gap-6">
              <SectionHeading
                title="Creating"
                accent="Stronger Networks"
                relaxed
              />

              <p className="max-w-[473px] text-base font-normal leading-[1.5] tracking-[-0.03em] text-[#2A313A] xl:text-[18px]">
                Innsaei continues to expand through strategic partnerships,
                collaborative meetings, and meaningful agreements with trusted
                brands and leading super shops.
              </p>
            </div>

            <div className="flex w-full items-center justify-between">
              <div
                aria-live="polite"
                className={`${libreBaskervilleRegular.className} text-2xl tracking-[-0.04em] text-[#2A313A] xl:text-[29px]`}
              >
                {activeIndex + 1}/ {networks.length}
              </div>

              <div className="flex items-center gap-[29px]">
                <button
                  type="button"
                  aria-label="Previous partnership"
                  onClick={() => scrollToSlide(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  className="flex size-[52px] cursor-pointer items-center justify-center rounded-full border border-[#1A1A1A] bg-white text-[#1A1A1A] transition-all duration-300 enabled:hover:border-[#00A14B] enabled:hover:bg-[#00A14B] enabled:hover:text-white enabled:hover:shadow-[0_7px_15px_rgba(0,161,75,0.4)] disabled:cursor-default disabled:opacity-40"
                >
                  <ChevronIcon direction="left" />
                </button>

                <button
                  type="button"
                  aria-label="Next partnership"
                  onClick={() => scrollToSlide(activeIndex + 1)}
                  disabled={activeIndex === networks.length - 1}
                  className="flex size-[52px] cursor-pointer items-center justify-center rounded-full border border-[#1A1A1A] bg-white text-[#1A1A1A] shadow-[0_7px_15px_rgba(0,161,75,0.4)] transition-all duration-300 enabled:hover:border-[#00A14B] enabled:hover:bg-[#00A14B] enabled:hover:text-white disabled:cursor-default disabled:opacity-40 disabled:shadow-none"
                >
                  <ChevronIcon direction="right" />
                </button>
              </div>
            </div>
          </div>

          <div
            data-no-animation
            className="relative min-w-0 xl:w-[calc(100%+max(0px,(100vw-100cqw)/2))]"
          >
            <div
              ref={sliderRef}
              role="region"
              aria-label="Innsaei partnerships"
              tabIndex={0}
              onScroll={handleScroll}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  scrollToSlide(activeIndex + 1);
                }

                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  scrollToSlide(activeIndex - 1);
                }
              }}
              className="flex w-full cursor-grab snap-x snap-mandatory items-start gap-5 overflow-x-auto overscroll-x-contain select-none [scrollbar-width:none] md:gap-8 xl:gap-[3cqw] [&::-webkit-scrollbar]:hidden"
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
                className="w-[calc(18%-20px)] shrink-0 md:w-[calc(35%-32px)] xl:w-[calc(100%-40.5cqw)]"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 z-10 hidden h-[38.125cqw] w-[10cqw] bg-gradient-to-r from-transparent to-white xl:block"
            />
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
        className="fixed inset-0 m-auto w-[90vw] max-w-[800px] overflow-hidden rounded-2xl bg-white p-3 backdrop:bg-black/60"
      >
        {selectedItem && (
          <div className="relative">
            <Image
              src={selectedItem.image}
              alt={selectedItem.alt}
              width={800}
              height={800}
              className="max-h-[80vh] w-full rounded-xl object-contain"
            />

            <button
              type="button"
              aria-label="Close image"
              onClick={() => dialogRef.current?.close()}
              className="absolute top-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white text-2xl text-black shadow-md"
            >
              ×
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
