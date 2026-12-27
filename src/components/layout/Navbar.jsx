"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import useDismiss from "@/hooks/useDismiss";

const navLinks = [
  { label: "Products", href: "/product-collections" },
  { label: "Brand Story", href: "/brand-story" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Articles", href: "/articles" },
  { label: "Contact Us", href: "/contact-us" },
];

function SearchField({ className = "", autoFocus = false }) {
  return (
    <label
      className={`h-9 items-center gap-2.5 border-b border-ink focus-within:border-primary ${className}`}
    >
      <Image src="/icons/search.svg" alt="" width={20} height={20} />
      <input
        type="text"
        inputMode="search"
        autoFocus={autoFocus}
        aria-label="Search for product"
        placeholder="Search for product"
        className="min-w-0 flex-1 bg-transparent text-sm leading-5 font-normal tracking-[-0.02em] outline-none placeholder:text-gray-500"
      />
    </label>
  );
}

function MobileMenu({ showSearch, onClose }) {
  return (
    <div className="popup absolute inset-x-0 top-full mt-2 rounded-3xl bg-white p-5 shadow-[0_16px_40px_rgba(0,0,0,0.14)] xl:hidden">
      {showSearch ? (
        <SearchField autoFocus className="flex w-full" />
      ) : (
        <ul className="flex flex-col">
          {navLinks.map(({ label, href }) => (
            <li
              key={href}
              className="border-b border-[#E2E8F0] last:border-none"
            >
              <Link
                href={href}
                onClick={onClose}
                className="block py-3 text-base leading-6 font-medium text-ink"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Navbar({ variant = "home" }) {
  const [openPanel, setOpenPanel] = useState(null);
  const headerRef = useRef(null);
  const closePanel = useCallback(() => setOpenPanel(null), []);

  const isListing = variant === "listing";
  const isBrandStory = variant === "brand-story";
  const isFullWidth = isListing || isBrandStory;

  const activeHref = isListing
    ? "/product-collections"
    : isBrandStory
      ? "/brand-story"
      : null;

  useDismiss(headerRef, openPanel !== null, closePanel);

  const togglePanel = (panel) =>
    setOpenPanel((current) => (current === panel ? null : panel));

  return (
    <header
      ref={headerRef}
      className={`site-header z-30 ${
        isFullWidth
          ? "relative w-full bg-white"
          : "absolute inset-x-0 top-4 xl:top-6"
      }`}
    >
      <div
        className={`site-container relative flex h-12 items-center justify-between xl:h-[92px] ${
          isFullWidth ? "" : "rounded-[64px] bg-white/90 px-5 md:px-7 xl:px-10"
        }`}
      >
        <Link href="/" aria-label="Innsaei Home" className="nav-logo">
          <Image
            src="/logos/innsaei.svg"
            alt="Innsaei"
            width={154}
            height={54}
            className="h-7 w-20 xl:h-[54px] xl:w-[154.29px]"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-4 text-ink md:gap-6"
        >
          <ul className="hidden items-center gap-6 xl:flex">
            {navLinks.map(({ label, href }) => {
              const active = href === activeHref;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`nav-link text-lg leading-7 font-medium ${
                      active
                        ? "text-[#007235] underline decoration-[#004420] underline-offset-4"
                        : ""
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <SearchField className="hidden w-[156px] md:flex xl:w-[164px]" />

          <button
            type="button"
            aria-label="Search"
            aria-expanded={openPanel === "search"}
            onClick={() => togglePanel("search")}
            className="md:hidden"
          >
            <Image src="/icons/search.svg" alt="" width={24} height={24} />
          </button>

          <button
            type="button"
            aria-label="Menu"
            aria-expanded={openPanel === "menu"}
            onClick={() => togglePanel("menu")}
            className="xl:hidden"
          >
            <Image src="/icons/menu.svg" alt="" width={24} height={24} />
          </button>
        </nav>

        {openPanel && (
          <MobileMenu
            showSearch={openPanel === "search"}
            onClose={closePanel}
          />
        )}
      </div>
    </header>
  );
}
