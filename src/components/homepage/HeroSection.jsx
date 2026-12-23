import Image from "next/image";
import { libreBaskerville } from "@/app/fonts";
import PrimaryButton from "@/components/ui/PrimaryButton";

const reviews = [
  {
    id: 1,
    name: "Akash",
    message: "Amazing product! Loved it 😍",
    position: "xl:ml-6",
  },
  {
    id: 2,
    name: "Helen",
    message: "My acne is fading 🙌",
    position: "xl:ml-14",
  },
  {
    id: 3,
    name: "Tina",
    message: "Love this serum 💕",
    position: "",
  },
  {
    id: 4,
    name: "Tina",
    message: "This cream is magic! 💝",
    position: "xl:ml-[42px] xl:mt-[5px]",
  },
];

function HeroReviews() {
  return (
    <ul
      aria-label="Customer reviews"
      className="relative z-10 flex w-full flex-col items-start gap-4 text-white xl:absolute xl:right-[7%] xl:bottom-[12.45%] xl:w-[348px] xl:gap-[26px]"
    >
      {reviews.map(({ id, name, message, position }) => (
        <li
          key={id}
          className={`flex min-h-[68px] w-fit max-w-full items-center gap-3 rounded-[20px] border border-white/20 bg-white/10 px-4 py-2 shadow-[0_8px_24px_rgb(0_0_0/0.12)] backdrop-blur-[12px] md:min-h-[76px] md:px-6 ${position}`}
        >
          <Image
            src="/images/homepage/review-product.png"
            alt=""
            width={36}
            height={36}
            className="shrink-0 object-contain"
          />

          <div className="min-w-0 tracking-[-0.02em]">
            <p className="text-sm leading-6 font-light md:text-base md:leading-[26px]">
              {name}
            </p>

            <p className="text-base leading-6 font-normal md:text-lg md:leading-7 xl:whitespace-nowrap">
              {message}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function HeroSection() {
  return (
    <section className="relative flex min-h-dvh w-full flex-col justify-end overflow-hidden">
      {/* Hero Background */}
      <Image
        src="/images/homepage/hero.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-top"
      />

      {/* Hero Content */}
      <div className="site-container relative z-10 flex flex-col items-start gap-12 pt-32 pb-12 md:pt-40 md:pb-16 xl:static xl:pb-[13.33dvh]">
        <div className="flex max-w-[622px] flex-col items-start text-white">
          <h1 className="text-[clamp(36px,9vw,64px)] leading-[1.2] font-semibold tracking-[-0.02em] xl:text-[min(5.208vw,9.8dvh,100px)]">
            Daily
            <br />
            Ritual For
            <span
              className={`${libreBaskerville.className} block whitespace-nowrap leading-[1.3] tracking-normal`}
            >
              Radiant Skin
            </span>
          </h1>

          <p className="mt-4 max-w-[545px] text-base leading-6 font-normal tracking-[-0.02em] md:mt-6 md:text-xl md:leading-7">
            Discover everyday skincare made with premium{" "}
            <br className="hidden xl:block" />
            Ingredients for soft, fresh, and naturally healthy-looking skin
          </p>

          <div className="mt-8 md:mt-12">
            <PrimaryButton href="/product-collections">
              Explore Products
            </PrimaryButton>
          </div>
        </div>

        {/* Customer Reviews */}
        <HeroReviews />
      </div>
    </section>
  );
}
