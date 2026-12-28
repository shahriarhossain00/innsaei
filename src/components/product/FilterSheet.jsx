"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import ChevronIcon from "@/components/ui/ChevronIcon";

export default function FilterSheet({ filters, total }) {
  const dialogRef = useRef(null);
  const [openGroup, setOpenGroup] = useState(null);
  const [selected, setSelected] = useState([]);

  const closeSheet = () => dialogRef.current?.close();

  const matching = filters
    .flatMap(({ options }) => options)
    .filter(({ name }) => selected.includes(name))
    .reduce((sum, { count = 0 }) => sum + count, 0);

  function toggleOption(name) {
    setSelected((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="flex h-8 items-center gap-2 rounded-lg border border-[#64748B] px-3 text-sm leading-5 tracking-[-0.02em] text-[#475263]"
      >
        Filter
        <span className="relative">
          <Image src="/icons/filter.svg" alt="" width={18} height={18} />

          {selected.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex size-3 items-center justify-center rounded-full bg-[#3B82F6] text-[8px] leading-none text-white">
              {selected.length}
            </span>
          )}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="filter-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeSheet();
        }}
        className="bottom-sheet mt-auto mb-0 max-h-[85dvh] w-full max-w-none rounded-t-2xl bg-white p-0 text-[#2A313A]"
      >
        <div className="px-4 pt-3 pb-8">
          <span
            aria-hidden="true"
            className="mx-auto block h-1 w-12 rounded-full bg-[#CFD4DB]"
          />

          <div className="mt-4 flex items-center justify-between">
            <h2
              id="filter-title"
              className="text-base leading-6 font-medium text-[#1A1A1A]"
            >
              Filter Products
            </h2>

            <button
              type="button"
              aria-label="Close filters"
              onClick={closeSheet}
              className="flex size-6 items-center justify-center rounded-full bg-[#F0F1F3] text-xl leading-none font-light text-[#475263]"
            >
              ×
            </button>
          </div>

          <div className="mt-3">
            {filters.map(({ key, label, options }) => {
              const isOpen = openGroup === key;

              const count = options.filter(({ name }) =>
                selected.includes(name),
              ).length;

              return (
                <div
                  key={key}
                  className={`border-b border-[#CFD4DB] last:border-none ${
                    isOpen ? "rounded-lg bg-[#F0F1F3] px-2" : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenGroup(isOpen ? null : key)}
                    className="flex w-full items-center gap-2 py-3.5 text-left text-[15px] leading-6"
                  >
                    {label}

                    {count > 0 && (
                      <span className="flex size-4 items-center justify-center rounded-full bg-[#3B82F6] text-[10px] text-white">
                        {count}
                      </span>
                    )}

                    <ChevronIcon
                      className={`ml-auto size-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div className="accordion" data-open={isOpen}>
                    <ul>
                      {options.map(({ name, count: products }) => (
                        <li key={name} className="last:pb-3">
                          <label className="flex h-7 cursor-pointer items-center gap-2.5 text-sm has-checked:text-[#009344]">
                            <input
                              type="checkbox"
                              checked={selected.includes(name)}
                              onChange={() => toggleOption(name)}
                              className="size-4 accent-[#009344]"
                            />

                            {name}

                            <span className="ml-auto text-xs">{products}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setSelected([])}
              className="text-sm leading-5 underline underline-offset-4"
            >
              Clear All
            </button>

            <button
              type="button"
              onClick={closeSheet}
              className="primary-button flex h-11 items-center gap-2 pr-3 pl-5 text-sm font-medium text-white"
            >
              Explore {matching || total} Products
              <Image
                src="/icons/arrow-right.svg"
                alt=""
                width={20}
                height={20}
              />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
