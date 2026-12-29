"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import useDismiss from "@/hooks/useDismiss";

const stores = [
  {
    name: "Chardike",
    logo: "/logos/chardike.svg",
    href: "https://chardike.com/",
  },
  {
    name: "Arogga",
    logo: "/logos/arogga.svg",
    href: "https://www.arogga.com/",
  },
  {
    name: "Shwapno",
    logo: "/logos/shwapno.svg",
    href: "https://www.shwapno.com/",
  },
  {
    name: "Shajgoj",
    icon: "/logos/shajgoj-icon.png",
    logo: "/logos/shajgoj.svg",
    href: "https://shop.shajgoj.com/",
  },
  {
    name: "AKS Pharmacy",
    logo: "/logos/aks-pharmacy.svg",
    href: null,
  },
  {
    name: "Daraz",
    logo: "/logos/daraz.svg",
    href: "https://www.daraz.com.bd/",
  },
];

function StoreArrow() {
  return (
    <span className="store-arrow flex size-full items-center justify-center rounded-full">
      <Image
        src="/icons/arrow-up-right.svg"
        alt=""
        width={32}
        height={32}
        className="size-1/2 object-contain brightness-0 invert"
      />
    </span>
  );
}

function ProductPrice({ price }) {
  return (
    <span className="flex flex-col items-start xl:gap-[0.25cqw]">
      <span className="text-xs leading-4 font-medium tracking-[-0.02em] text-[#F0F1F3] xl:text-[1cqw] xl:leading-[1.625]">
        Starting From
      </span>

      <span className="flex items-center">
        <Image
          src="/icons/taka.svg"
          alt="Taka"
          width={16}
          height={24}
          className="h-4 w-auto brightness-0 invert xl:h-[1.5cqw] xl:w-[1cqw]"
        />

        <span className="text-[17px] xl:text-[1.655cqw] leading-[1.2] font-medium text-white">
          {price.toFixed(2)}
        </span>
      </span>
    </span>
  );
}

export default function ProductStores({ price }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);

  const close = useCallback(() => {
    setIsOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  useDismiss(containerRef, isOpen, close);

  return (
    <div
      ref={containerRef}
      className={`absolute right-0 bottom-[232px] min-[380px]:bottom-[212px] z-20 md:bottom-8 xl:bottom-[10%] ${
        isOpen ? "is-open" : ""
      }`}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="product-store-list"
        aria-label={isOpen ? "Close store list" : "View available stores"}
        onClick={() => setIsOpen((previous) => !previous)}
        className="store-trigger product-glass flex h-[50px] w-[195px] items-center justify-between rounded-full py-2 pr-2 pl-5 xl:h-[5.375cqw] xl:w-[18.6875cqw] xl:rounded-[1.25cqw] xl:py-[0.75cqw] xl:pr-[0.75cqw] xl:pl-[2cqw]"
      >
        <ProductPrice price={price} />

        <span className="size-8 shrink-0 xl:size-[3.875cqw]">
          <StoreArrow />
        </span>
      </button>

      <div
        id="product-store-list"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className="store-panel product-glass absolute right-0 bottom-0 w-[240px] overflow-hidden rounded-2xl xl:w-[20cqw] xl:rounded-[1.25cqw] text-white"
      >
        <ul className="px-4 py-2 xl:px-[1cqw] xl:py-[0.75cqw]">
          {stores.map(({ name, logo, icon, href }) => (
            <li
              key={name}
              className="border-b border-white/80 last:border-none"
            >
              <a
                href={href || undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                aria-disabled={!href}
                className="store-link flex h-11 items-center justify-between xl:h-[4cqw]"
              >
                <div className="flex items-center gap-2 xl:gap-[0.5cqw]">
                  {icon && (
                    <Image
                      src={icon}
                      alt=""
                      width={24}
                      height={24}
                      className="size-4 object-contain xl:size-[1.5cqw] brightness-0 invert"
                    />
                  )}

                  <Image
                    src={logo}
                    alt={name}
                    width={150}
                    height={32}
                    className="h-5 w-auto max-w-[130px] object-contain object-left xl:h-[2cqw] xl:max-w-[10cqw] brightness-0 invert"
                  />
                </div>

                <span className="size-6 shrink-0 xl:size-[2cqw]">
                  <StoreArrow />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={close}
          className="flex h-14 w-full items-center justify-between border-t border-white/30 bg-white/20 px-4 xl:h-[5.375cqw] xl:px-[1cqw]"
        >
          <ProductPrice price={price} />

          <span className="flex flex-col items-end gap-[0.25cqw]">
            <Image
              src="/icons/rating-stars.svg"
              alt="5 out of 5 stars"
              width={76}
              height={12}
              className="h-auto w-16 xl:w-[4.75cqw]"
            />

            <span className="text-xs leading-4 text-white xl:text-[1cqw]">
              25.7M Reviews
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
