import Image from "next/image";

export default function ProductGallery() {
  return (
    <div className="absolute top-[374px] left-0 flex items-center gap-2 md:top-[27%] xl:top-[25.52%] xl:h-[20.625cqw] xl:gap-[1.5cqw]">
      <div className="product-gallery-window relative h-[104px] w-8 [clip-path:inset(0_-24px)] xl:h-[16.5cqw] xl:w-[5cqw]">
        <div className="product-gallery-track flex flex-col gap-1 pb-1 xl:gap-[0.75cqw] xl:pb-[0.75cqw]">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="product-thumbnail relative size-8 shrink-0 overflow-hidden rounded border border-white shadow-[7px_-2px_19.8px_rgba(0,0,0,0.33)] xl:size-[5cqw] xl:rounded-[0.5cqw] xl:border-2 [&:nth-child(2)]:border-[#00C76A]"
            >
              <Image
                src="/images/product-details/thumbnail.png"
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="h-[104px] w-px bg-gradient-to-b from-transparent via-white to-transparent xl:h-full"
      />
    </div>
  );
}
