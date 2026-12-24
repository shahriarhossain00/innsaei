import Image from "next/image";
import { inter } from "@/app/fonts";
import ShareProduct from "./ShareProduct";

export default function ProductPreview() {
  return (
    <div
      className={`${inter.className} product-preview-card product-glass absolute top-[33.39%] left-[45.0625%] z-10 flex h-[9cqw] w-[25.5cqw] cursor-pointer items-center justify-between rounded-[1.25cqw] py-[0.75cqw] pr-[0.75cqw] pl-[2cqw]`}
    >
      <div className="flex w-[13.125cqw] flex-col items-start">
        <Image
          src="/icons/rating-stars.svg"
          alt="5 out of 5 stars"
          width={114}
          height={18}
          className="h-auto w-[7.125cqw]"
        />

        <h3 className="mt-[0.75cqw] text-[1cqw] leading-[1.3] font-medium tracking-[-0.02em] text-[#14153D]">
          Innsaei Salicylic Acid Acne Cleansing Foam
        </h3>

        <p className="mt-[1cqw] text-[1cqw] leading-[1.3] tracking-[-0.02em] text-[#334155]">
          250g
        </p>
      </div>

      <Image
        src="/images/product-details/preview.png"
        alt="Innsaei Hair Serum"
        width={120}
        height={120}
        className="size-[7.5cqw] shrink-0 rounded-[0.5cqw] object-cover"
      />

      <ShareProduct />
    </div>
  );
}
