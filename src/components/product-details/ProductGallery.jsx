import Image from "next/image";

export default function ProductGallery() {
  return (
    <div className="absolute top-[25.52%] left-0 flex h-[20.625cqw] items-center gap-[1.5cqw]">
      <div className="product-gallery-window relative w-[5cqw]">
        <div className="product-gallery-track flex flex-col gap-[0.75cqw] pb-[0.75cqw]">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="product-thumbnail relative size-[5cqw] shrink-0 overflow-hidden rounded-[0.5cqw] border-2 border-white shadow-[7px_-2px_19.8px_rgba(0,0,0,0.33)]"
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
        className="h-full w-px bg-gradient-to-b from-transparent via-white to-transparent"
      />
    </div>
  );
}
