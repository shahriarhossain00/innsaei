import Image from "next/image";
import ShareProduct from "./ShareProduct";

export default function ProductPreview() {
  return (
    <div className="product-preview-card product-glass absolute top-[277px] left-[72px] z-10 flex h-[73px] w-[217px] items-center justify-between rounded-xl p-[7px] pl-3 md:top-[29%] md:left-[35%] xl:top-[33.39%] xl:left-[45.0625%] xl:h-[9cqw] xl:w-[25.5cqw] xl:rounded-[1.25cqw] xl:p-[0.75cqw] xl:pl-[2cqw]">
      <div className="flex flex-col items-start xl:w-[13.125cqw]">
        <Image
          src="/icons/rating-stars.svg"
          alt="5 out of 5 stars"
          width={114}
          height={18}
          className="h-auto w-16 xl:w-[7.125cqw]"
        />

        <h3 className="mt-1 text-[10px] leading-[1.3] font-medium tracking-[-0.02em] text-[#14153D] xl:mt-[0.75cqw] xl:text-[1cqw]">
          Innsaei Salicylic Acid Acne Cleansing Foam
        </h3>

        <p className="mt-0.5 text-[9px] leading-[1.3] tracking-[-0.02em] text-[#334155] xl:mt-[1cqw] xl:text-[1cqw]">
          250g
        </p>
      </div>

      <Image
        src="/images/product-details/preview.png"
        alt="Innsaei Hair Serum"
        width={120}
        height={120}
        className="size-[58px] shrink-0 rounded-md object-cover xl:size-[7.5cqw] xl:rounded-[0.5cqw]"
      />

      <ShareProduct />
    </div>
  );
}
