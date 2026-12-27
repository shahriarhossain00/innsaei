import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  const {
    slug,
    name,
    description,
    image,
    badge,
    volume,
    price,
    rating = 5,
  } = product;

  return (
    <article
      data-reveal-on-load
      className="hover-card product-card group flex h-full flex-col rounded-lg bg-white p-2 md:p-3 xl:p-4"
    >
      <Link href={`/product-collections/>${slug}`} className="flex flex-1 flex-col">
        <div className="relative aspect-square w-full overflow-hidden rounded-md bg-white">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 30vw, 45vw"
            className="hover-image object-contain"
          />

          {badge && (
            <span
              className={`absolute top-2 left-2 z-10 rounded-full px-2 py-0.5 text-xs xl:top-3 xl:left-3 xl:px-3 xl:py-1 font-medium text-white ${
                badge === "Bestseller" ? "bg-[#F5A623]" : "bg-[#14153D]"
              }`}
            >
              {badge}
            </span>
          )}
        </div>

        <div
          data-reveal
          data-reveal-content
          data-reveal-on-load
          className="mt-2 flex flex-1 flex-col px-1 md:mt-3 xl:mt-4 xl:px-0"
        >
          <h3 className="line-clamp-2 text-sm leading-5 font-medium text-[#14153D] underline-offset-4 group-hover:underline md:text-base md:leading-[26px] xl:line-clamp-none xl:min-h-12 xl:leading-6">
            {name}
          </h3>

          <p className="mt-1 text-xs leading-5 text-[#7A8491] md:text-sm">
            {description}
          </p>

          <div className="mt-auto flex items-end justify-between pt-3 xl:pt-5">
            <div className="flex items-center gap-1">
              <Image
                src="/icons/taka.svg"
                alt="Taka"
                width={16}
                height={20}
                className="h-4 w-auto xl:h-5"
              />

              <span className="text-base font-medium text-[#1A1A1A] xl:text-lg">
                {price.toFixed(2)}
              </span>
            </div>

            <div className="flex flex-col items-end gap-1">
              <span className="text-xs text-[#7A8491]">{volume}</span>

              <Image
                src="/icons/rating-stars.svg"
                alt={`${rating} out of 5 stars`}
                width={76}
                height={12}
                className="h-2.5 w-14 object-contain xl:h-3 xl:w-[76px]"
              />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
