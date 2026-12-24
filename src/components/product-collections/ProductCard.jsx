import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  const {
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
      className="hover-card product-card group flex h-full flex-col rounded-lg bg-white p-4"
    >
      <Link href="/product-details" className="flex flex-1 flex-col">
        <div className="relative aspect-square w-full overflow-hidden rounded-md bg-white">
          <Image
            src={image}
            alt={name}
            fill
            sizes="25vw"
            className="hover-image object-contain"
          />

          {badge && (
            <span
              className={`absolute top-3 left-3 z-10 rounded-full px-3 py-1 text-xs font-medium text-white ${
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
          className="mt-4 flex flex-1 flex-col"
        >
          <h3 className="min-h-12 text-base leading-6 font-medium text-[#14153D] underline-offset-4 group-hover:underline">
            {name}
          </h3>

          <p className="mt-1 text-sm leading-5 text-[#7A8491]">{description}</p>

          <div className="mt-auto flex items-end justify-between pt-5">
            <div className="flex items-center gap-1">
              <Image src="/icons/taka.svg" alt="Taka" width={16} height={20} />

              <span className="text-lg font-medium text-[#1A1A1A]">
                {price}
              </span>
            </div>

            <div className="flex flex-col items-end gap-1">
              <span className="text-xs text-[#7A8491]">{volume}</span>

              <Image
                src="/icons/rating-stars.svg"
                alt={`${rating} out of 5 stars`}
                width={76}
                height={12}
                className="h-3 w-[76px] object-contain"
              />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
