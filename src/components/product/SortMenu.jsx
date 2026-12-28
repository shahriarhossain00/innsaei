"use client";

import { useCallback, useRef, useState } from "react";
import useDismiss from "@/hooks/useDismiss";
import ChevronIcon from "@/components/ui/ChevronIcon";

const sortOptions = ["All Products", "New Arrival", "Best Seller"];

export default function SortMenu() {
  const [selected, setSelected] = useState("New Arrival");
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const close = useCallback(() => setIsOpen(false), []);

  useDismiss(menuRef, isOpen, close);

  return (
    <div ref={menuRef} className="relative shrink-0 xl:hidden">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex h-8 items-center gap-2 rounded-lg border border-[#64748B] px-3 text-sm leading-5 tracking-[-0.02em] text-[#475263]"
      >
        {selected}
        <ChevronIcon className="size-4" />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="popup absolute top-full right-0 z-20 mt-2 w-[156px] rounded-lg bg-white p-4 shadow-[0_16px_40px_rgba(0,0,0,0.16)]"
        >
          <p className="text-base leading-6 font-medium text-[#14153D]">
            Sort By
          </p>

          {sortOptions.map((option) => (
            <button
              key={option}
              type="button"
              role="menuitemradio"
              aria-checked={option === selected}
              onClick={() => {
                setSelected(option);
                close();
              }}
              className={`flex w-full items-center justify-between border-b border-[#CFD4DB] py-2 text-sm leading-5 last:border-none last:pb-0 ${
                option === selected ? "text-[#009344]" : "text-[#2A313A]"
              }`}
            >
              {option}
              {option === selected && <span aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
