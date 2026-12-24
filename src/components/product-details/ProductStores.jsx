"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { inter } from "@/app/fonts";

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

function ProductPrice() {
  return (
    <span className="flex flex-col items-start gap-[0.25cqw]">
      <span className="text-[1cqw] leading-[1.625] font-medium tracking-[-0.02em] text-[#F0F1F3]">
        Starting From
      </span>

      <span className="flex items-center">
        <Image
          src="/icons/taka.svg"
          alt="Taka"
          width={16}
          height={24}
          className="h-[1.5cqw] w-[1cqw] brightness-0 invert"
        />

        <span className="text-[1.655cqw] leading-[1.2] font-medium text-white">
          390.00
        </span>
      </span>
    </span>
  );
}

export default function ProductStores() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event) {
      if (!containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className={`${inter.className} product-stores absolute right-0 bottom-[10%] z-20 ${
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
        className="store-trigger product-glass flex h-[5.375cqw] w-[18.6875cqw] items-center justify-between rounded-[1.25cqw] py-[0.75cqw] pr-[0.75cqw] pl-[2cqw]"
      >
        <ProductPrice />

        <span className="size-[3.875cqw] shrink-0 text-white">
          <StoreArrow />
        </span>
      </button>

      <div
        id="product-store-list"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className="store-panel product-glass absolute right-0 bottom-0 w-[20cqw] overflow-hidden rounded-[1.25cqw] text-white"
      >
        <ul className="px-[1cqw] py-[0.75cqw]">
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
                className={`store-link flex h-[4cqw] items-center justify-between ${
                  href ? "cursor-pointer" : "cursor-not-allowed"
                }`}
              >
                <div className="flex items-center gap-[0.5cqw]">
                  {icon && (
                    <Image
                      src={icon}
                      alt=""
                      width={24}
                      height={24}
                      className="size-[1.5cqw] object-contain brightness-0 invert"
                    />
                  )}

                  <Image
                    src={logo}
                    alt={name}
                    width={150}
                    height={32}
                    className="h-[2cqw] w-auto max-w-[10cqw] object-contain object-left brightness-0 invert"
                  />
                </div>

                <span className="size-[2cqw] shrink-0">
                  <StoreArrow />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => {
            setIsOpen(false);
            buttonRef.current?.focus();
          }}
          className="store-panel-footer flex h-[5.375cqw] w-full items-center justify-between border-t border-white/60 bg-white/10 px-[1cqw]"
        >
          <ProductPrice />

          <span className="flex flex-col items-end gap-[0.25cqw]">
            <Image
              src="/icons/rating-stars.svg"
              alt="5 out of 5 stars"
              width={76}
              height={12}
              className="h-auto w-[4.75cqw]"
            />

            <span className="text-[1cqw] leading-[1.3] text-white">
              25.7M Reviews
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
