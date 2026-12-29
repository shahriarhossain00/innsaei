"use client";

import { useState } from "react";
import { inter } from "@/app/fonts";
import ChevronIcon from "@/components/ui/ChevronIcon";
import FilterSheet from "./FilterSheet";
import SortMenu from "./SortMenu";

const defaultFilters = [
  {
    key: "category",
    label: "Select category",
    options: [
      { name: "Cleansers", count: 187 },
      { name: "Serums", count: 12 },
      { name: "Sunscreen", count: 22 },
      { name: "Hair Oil", count: 48 },
      { name: "Shampoo", count: 38 },
      { name: "Baby Care", count: 12 },
      { name: "Moisturizers", count: 20 },
      { name: "Shower Gels", count: 20 },
      { name: "Essential Oil", count: 20 },
    ],
  },
  {
    key: "skinType",
    label: "Select skin type",
    options: [
      { name: "Oily" },
      { name: "Dry" },
      { name: "Normal" },
      { name: "Combination" },
      { name: "Sensitive" },
    ],
  },
  {
    key: "ingredient",
    label: "Select ingredient",
    options: [
      { name: "Salicylic Acid" },
      { name: "Niacinamide" },
      { name: "Hyaluronic Acid" },
    ],
  },
];

const sortOptions = [
  "Latest",
  "Oldest",
  "Price: Low to High",
  "Price: High to Low",
];

function FilterDropdown({ label, options }) {
  const [selected, setSelected] = useState("");

  return (
    <label className="relative flex h-8 w-full max-w-[320px] items-center justify-between border-b border-[#475263] text-sm leading-5 tracking-[-0.02em] text-[#475263] xl:h-12 xl:text-lg xl:leading-7">
      <span>{selected || label}</span>

      <ChevronIcon />

      <select
        aria-label={label}
        value={selected}
        onChange={(event) => setSelected(event.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      >
        <option value="">{label}</option>

        {options.map(({ name }) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

function SortDropdown() {
  const [sortBy, setSortBy] = useState("Latest");

  return (
    <label className="relative hidden h-12 min-w-[192px] shrink-0 items-center gap-3 rounded-lg border border-[#64748B] pr-2 pl-4 text-lg leading-7 tracking-[-0.02em] xl:flex">
      <span className="text-[#475569]">Sort By:</span>

      <span className="flex flex-1 items-center justify-between gap-4 font-medium text-[#0F172A]">
        {sortBy}
        <ChevronIcon />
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

export default function ProductFilters({ lists, total = 123 }) {
  const filters = defaultFilters.map((filter) =>
    lists[filter.key].length > 0
      ? { ...filter, options: lists[filter.key] }
      : filter,
  );
  return (
    <section
      data-reveal
      data-reveal-on-load
      className="site-container relative z-20 pt-3 md:pt-5 xl:pt-12"
    >
      <div
        className={`${inter.className} flex flex-col gap-4 rounded-xl bg-white p-2 md:p-4 xl:gap-6 xl:px-8 xl:py-6`}
      >
        <div className="flex items-center justify-between gap-8">
          <FilterSheet filters={filters} total={total} />

          <div className="hidden w-full max-w-[1024px] items-center gap-6 md:flex xl:gap-8">
            {filters.map(({ key, label, options }) => (
              <FilterDropdown key={key} label={label} options={options} />
            ))}
          </div>

          <SortMenu />

          <SortDropdown />
        </div>

        <p className="hidden text-sm leading-5 tracking-[-0.02em] text-[#1A1A1A] md:block">
          Total {total} Items found
        </p>
      </div>
    </section>
  );
}
