import Image from "next/image";
import { libreBaskervilleRegular } from "@/app/fonts";

const roundedLeft = "rounded-tl-[10cqw]";
const roundedRight = "rounded-tr-[10cqw]";

const columns = [
  {
    className: "flex-col-reverse md:flex-col",
    tiles: [
      {
        image: "gallery-booth.jpg",
        alt: "Visitors at the Innsaei booth",
        className: `h-[22.3cqw] object-bottom md:h-[25.6cqw] ${roundedRight}`,
      },
      {
        number: "1.3M",
        label: "Happy Customer",
        className: `h-[22.2cqw] bg-[#D9D3FF] md:h-[20.1cqw] ${roundedRight}`,
      },
    ],
  },
  {
    className: "flex-col",
    tiles: [
      {
        image: "gallery-award.jpg",
        alt: "Innsaei team receiving a prize",
        className: `h-[19cqw] ${roundedRight}`,
      },
      {
        number: "10+",
        label: "Sales Channel",
        className: `h-[22cqw] bg-[#D3FEE8] md:h-[20.1cqw] ${roundedRight}`,
      },
    ],
  },
  {
    className: "flex-col",
    tiles: [
      {
        number: "2500+",
        label: "Shops Available",
        className: `h-[22.4cqw] bg-[#C5E8FF] ${roundedLeft}`,
      },
      {
        image: "gallery-headphones.jpg",
        alt: "Innsaei creator wearing headphones",
        className: `h-[12.6cqw] ${roundedRight}`,
      },
    ],
  },
  {
    className: "flex-col",
    tiles: [
      {
        image: "gallery-review.jpg",
        alt: "Customer holding an Innsaei product",
        className: `h-[19.9cqw] ${roundedLeft}`,
      },
      {
        number: "20+",
        label: "Products",
        className: `h-[22.6cqw] bg-[#FFD4EE] ${roundedRight}`,
      },
    ],
  },
];

function GalleryTile({ image, alt, number, label, className }) {
  if (image) {
    return (
      <div className={`concern-image relative overflow-hidden ${className}`}>
        <Image
          src={`/images/brand-story/${image}`}
          alt={alt}
          fill
          sizes="25vw"
          className="concern-zoom object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`formula-pill flex flex-col justify-end gap-[0.5cqw] pb-[3.6cqw] pl-[2cqw] text-[#2A313A] ${className}`}
    >
      <p
        className={`${libreBaskervilleRegular.className} text-[5.2cqw] leading-[1.125] tracking-[-0.04em]`}
      >
        {number}
      </p>

      <p className="text-[max(2.27cqw,9px)] leading-[1.5] whitespace-nowrap">
        {label}
      </p>
    </div>
  );
}

export default function GalleryTiles() {
  return (
    <div className="@container relative mx-auto mt-11 w-full md:mt-[18px] md:w-[88%] xl:hidden">
      <div className="grid grid-cols-[88fr_82fr_82fr_86fr] items-end gap-[2cqw]">
        {columns.map(({ className, tiles }) => (
          <div
            key={tiles[0].alt ?? tiles[0].label}
            data-reveal
            className={`flex gap-[1.7cqw] ${className}`}
          >
            {tiles.map((tile) => (
              <GalleryTile key={tile.alt ?? tile.label} {...tile} />
            ))}
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-[22%] bg-gradient-to-b from-transparent to-white md:h-[18%]"
      />
    </div>
  );
}
