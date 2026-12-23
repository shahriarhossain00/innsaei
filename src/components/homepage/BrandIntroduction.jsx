import Image from "next/image";
import { libreBaskerville } from "@/app/fonts";
import BrandCareCard from "./BrandCareCard";

const customers = [
  {
    image: "/images/homepage/customer-1.png",
    rotation: "-rotate-[6.61deg]",
  },
  {
    image: "/images/homepage/customer-2.png",
    rotation: "rotate-[6.25deg]",
  },
  {
    image: "/images/homepage/customer-3.png",
    rotation: "-rotate-[4.92deg]",
  },
];

export default function BrandIntroduction() {
  return (
    <section className="bg-[#FBFFF6] py-[88px]">
      <div className="site-container">
        <div className="flex items-end justify-between gap-8">
          <h2 className="text-[#14153D]">
            <span className="block text-[min(3.125vw,60px)] leading-[1.3] font-semibold tracking-[-0.02em]">
              Naturally Elevate Your Skin
            </span>

            <span
              className={`${libreBaskerville.className} block text-[min(3.75vw,72px)] leading-[1.3]`}
            >
              with Korean skincare formula
            </span>
          </h2>

          <div className="flex shrink-0 items-center gap-5">
            <div className="flex flex-col items-end gap-1">
              <Image
                src="/icons/rating-stars.svg"
                alt="5 out of 5 stars"
                width={76}
                height={12}
              />

              <p className="whitespace-nowrap text-base leading-7 tracking-[-0.02em] text-[#2D363A]">
                <span className="text-lg font-medium">5.8M+</span> Happy
                Customers
              </p>
            </div>

            <div className="flex items-center gap-1">
              {customers.map(({ image, rotation }) => (
                <Image
                  key={image}
                  src={image}
                  alt=""
                  width={48}
                  height={48}
                  className={`size-12 rounded-[3.84px] border-2 border-white object-cover ${rotation}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid aspect-[1600/784] grid-cols-2 grid-rows-2 gap-x-8 gap-y-[34px]">
          <BrandCareCard />

          <div className="relative overflow-hidden rounded-3xl bg-[#32A45D]" />

          <div className="relative overflow-hidden rounded-3xl bg-[#429DB8]" />
        </div>
      </div>
    </section>
  );
}
