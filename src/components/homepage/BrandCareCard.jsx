import Image from "next/image";

export default function BrandCareCard() {
  return (
    <article className="@container relative row-span-2 overflow-hidden rounded-3xl bg-[#F3F2F7]">
      <Image
        src="/images/homepage/brand-care.png"
        alt="Two women showcasing Korean skincare"
        fill
        sizes="(min-width: 1920px) 602px, 32vw"
        className="object-contain object-right"
      />

      <div className="absolute inset-y-[3.571%] left-[3.571%] flex w-[55.485%] flex-col items-center justify-between rounded-2xl bg-white pt-[6.122cqw] pb-[3.571cqw] text-center shadow-[0_1px_2px_rgba(179,179,179,0.1)]">
        <div className="flex w-full flex-col items-center gap-[2.041cqw]">
          <h3 className="bg-linear-to-b from-[#78D0A1] to-[#005527] bg-clip-text text-[5.612cqw] leading-[1.2] font-bold text-transparent">
            Korean care for
            <br />
            every skin
          </h3>

          <p className="w-[91%] text-[2.296cqw] leading-[1.556] tracking-[-0.02em] text-[#007235]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore
          </p>
        </div>

        <Image
          src="/images/homepage/skincare-bubbles.png"
          alt=""
          width={293}
          height={245}
          sizes="(min-width: 1920px) 293px, 16vw"
          className="h-auto w-[37.372cqw] -translate-x-[1.02cqw]"
        />

        <div className="flex w-[90.8%] flex-col items-center gap-[0.765cqw]">
          <Image
            src="/logos/innsaei-dark.svg"
            alt="Innsaei"
            width={114}
            height={40}
            className="h-auto w-[14.54cqw]"
          />

          <p className="text-[1.786cqw] leading-[1.43] tracking-[-0.02em] text-[#525D65]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore
          </p>
        </div>
      </div>
    </article>
  );
}
