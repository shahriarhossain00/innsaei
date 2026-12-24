"use client";

import { useState } from "react";
import { inter } from "@/app/fonts";

const filters = [
  {
    key: "category",
    label: "Select category",
    options: ["Cleanser", "Serum", "Moisturizer", "Sunscreen"],
  },
  {
    key: "skinType",
    label: "Select skin type",
    options: ["Oily", "Dry", "Normal", "Combination", "Sensitive"],
  },
  {
    key: "ingredient",
    label: "Select ingredient",
    options: ["Salicylic Acid", "Niacinamide", "Hyaluronic Acid"],
  },
];

const sortOptions = [
  "Latest",
  "Oldest",
  "Price: Low to High",
  "Price: High to Low",
];

function DropdownArrow() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M4 7L10 13L16 7"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FilterDropdown({ label, options }) {
  const [selected, setSelected] = useState("");

  return (
    <label className="relative flex h-12 w-full max-w-[320px] items-center justify-between border-b border-[#475263] text-lg leading-7 tracking-[-0.02em] text-[#475263]">
      <span>{selected || label}</span>

      <DropdownArrow />

      <select
        aria-label={label}
        value={selected}
        onChange={(event) => setSelected(event.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      >
        <option value="">{label}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function SortDropdown() {
  const [sortBy, setSortBy] = useState("Latest");

  return (
    <label className="relative flex h-12 min-w-[192px] shrink-0 items-center gap-3 rounded-lg border border-[#64748B] pr-2 pl-4 text-lg leading-7 tracking-[-0.02em]">
      <span className="text-[#475569]">Sort By:</span>

      <span className="flex flex-1 items-center justify-between gap-4 font-medium text-[#0F172A]">
        {sortBy}
        <DropdownArrow />
      </span>

      <select
        aria-label="Sort products"
        value={sortBy}
        onChange={(event) => setSortBy(event.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      >
        {sortOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function ProductFilters({ total = 123 }) {
  return (
    <section data-reveal data-reveal-on-load className="site-container pt-12">
      <div
        className={`${inter.className} flex flex-col gap-6 rounded-xl bg-white px-8 py-6`}
      >
        <div className="flex items-center justify-between gap-8">
          <div className="flex w-full max-w-[1024px] items-center gap-8">
            {filters.map(({ key, label, options }) => (
              <FilterDropdown key={key} label={label} options={options} />
            ))}
          </div>

          <SortDropdown />
        </div>

        <p className="text-sm leading-5 tracking-[-0.02em] text-[#1A1A1A]">
          Total {total} Items found
        </p>
      </div>
    </section>
  );
}
