import Image from "next/image";
import Link from "next/link";
import { figtree } from "@/app/fonts";

function ProductRating({ rating }) {
  return (
    <div
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className="flex items-center gap-1"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Image
          key={index}
          src="/icons/star.svg"
          alt=""
          width={12}
          height={12}
          className={`size-2.5 xl:size-3 ${
            index < Math.round(rating) ? "opacity-100" : "opacity-30"
          }`}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product }) {
  const {
    name,
    image,
    imageAlt,
    description,
    price,
    volume,
    rating,
    badge,
    href,
  } = product;

  return (
    <article className="group flex h-full flex-col rounded-lg bg-white p-2 transition-shadow duration-300 md:p-3 hover:shadow-[0_112px_45px_rgba(158,158,158,0.01),0_63px_38px_rgba(158,158,158,0.05),0_28px_28px_rgba(158,158,158,0.09),0_7px_15px_rgba(158,158,158,0.1)]">
      <Link href={href} className="flex h-full flex-col gap-2 rounded-lg">
        <div className="relative aspect-square w-full overflow-hidden rounded-t-[8.28px] bg-[#F0F1F3]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1920px) 352px, (min-width: 1280px) 22vw, (min-width: 768px) 30vw, 45vw"
            className="object-cover object-[center_75%] transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.098]"
          />

          {badge && (
            <span
              className={`absolute top-2 left-2 inline-flex h-[22px] items-center justify-center rounded-full px-2 text-xs md:h-6 xl:top-[12.42px] xl:left-[12.42px] xl:h-[29px] xl:px-[10.4px] xl:text-[16.56px] xl:leading-[26.92px] font-medium tracking-[-0.02em] text-white ${
                badge === "Bestseller" ? "bg-[#F3AC3D]" : "bg-[#14153D]"
              }`}
            >
              {badge}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3 px-1 py-2 xl:gap-5 xl:px-2 xl:py-3">
          <div className="flex flex-col gap-1 xl:gap-2">
            <h3 className="line-clamp-2 text-sm leading-5 md:text-base md:leading-[26px] xl:line-clamp-none xl:text-xl xl:leading-[1.3] font-medium tracking-[-0.02em] text-[#14153D] underline-offset-[3px] group-hover:underline group-focus-within:underline">
              {name}
            </h3>

            <p className="text-xs leading-5 font-normal tracking-[-0.02em] text-[#5B6A7E] md:text-sm xl:text-base xl:leading-[26px]">
              {description}
            </p>
          </div>

          <div className="flex items-end justify-between gap-2 xl:gap-5">
            <p
              className={`${figtree.className} flex items-center text-base leading-[1.2] md:text-lg xl:text-2xl font-semibold text-[#2A313A]`}
            >
              <Image
                src="/icons/taka.svg"
                alt="BDT"
                width={22}
                height={22}
                className="size-4 shrink-0 xl:size-[22px]"
              />

              {price.toFixed(2)}
            </p>

            <div className="flex flex-col items-end gap-1 xl:gap-2.5">
              <span className="text-sm leading-5 font-normal tracking-[-0.02em] text-[#64748B] xl:text-base xl:leading-[26px]">
                {volume}
              </span>

              <ProductRating rating={rating} />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
