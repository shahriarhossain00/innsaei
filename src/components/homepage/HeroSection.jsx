import Image, { getImageProps } from "next/image";
import { libreBaskerville } from "@/app/fonts";
import PrimaryButton from "@/components/ui/PrimaryButton";

const reviews = [
  {
    id: 1,
    name: "Akash",
    message: "Amazing product! Loved it 😍",
    position: "ml-4 md:ml-6",
  },
  {
    id: 2,
    name: "Helen",
    message: "My acne is fading 🙌",
    position: "ml-10 md:ml-14",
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
    position: "ml-6 md:ml-[42px]",
  },
];

const { props: heroPoster } = getImageProps({
  src: "/images/homepage/hero.jpg",
  alt: "",
  width: 960,
  height: 510,
});

function HeroReviews() {
  return (
    <ul
      aria-label="Customer reviews"
      className="hero-reviews relative z-10 order-first w-[270px] shrink-0 self-end text-white md:order-none md:w-[304px] xl:absolute xl:right-[7%] xl:bottom-[12.45%] xl:w-[348px]"
    >
      {reviews.map(({ id, name, message, position }, index) => (
        <li
          key={id}
          style={{ "--i": index }}
          className={`absolute top-0 left-0 flex min-h-[52px] w-fit items-center gap-2.5 rounded-[26px] border border-white/20 bg-white/10 px-3.5 py-1.5 shadow-[0_8px_24px_rgb(0_0_0/0.12)] backdrop-blur-[12px] md:min-h-[60px] md:rounded-[30px] md:px-5 xl:min-h-[76px] xl:gap-3 xl:rounded-[20px] xl:px-6 xl:py-2 ${position}`}
        >
          <Image
            src="/images/homepage/review-product.png"
            alt=""
            width={36}
            height={36}
            className="size-7 shrink-0 object-contain xl:size-9"
          />

          <div className="min-w-0 tracking-[-0.02em]">
            <p className="text-xs leading-4 font-light md:text-sm md:leading-5 xl:text-base xl:leading-[26px]">
              {name}
            </p>

            <p className="text-sm leading-5 font-normal whitespace-nowrap md:text-base md:leading-6 xl:text-lg xl:leading-7">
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
      <video
        src="/images/homepage/hero-vdo.mp4"
        poster={heroPoster.src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover object-top"
      />

      <div
        data-no-animation
        className="site-container relative z-10 flex flex-col items-start gap-6 pt-24 pb-12 md:flex-row md:items-end md:justify-between md:gap-4 md:pb-[88px] xl:static xl:flex-col xl:items-start xl:justify-start xl:gap-12 xl:pt-40 xl:pb-[13.33dvh]"
      >
        <div className="flex max-w-[622px] flex-col items-start text-white">
          <h1 className="hero-heading text-5xl leading-[1.2] md:leading-[1.2] font-semibold tracking-[-0.02em] xl:text-[min(5.208vw,9.8dvh,100px)]">
            Daily
            <br />
            Ritual For
            <span
              className={`${libreBaskerville.className} block whitespace-nowrap leading-[1.3] tracking-normal`}
            >
              Radiant Skin
            </span>
          </h1>

          <p className="hero-description mt-4 max-w-[545px] text-base leading-[26px] font-light tracking-[-0.02em] md:max-w-[360px] md:leading-6 xl:mt-6 xl:max-w-[545px] xl:text-xl xl:leading-7 xl:font-normal">
            Discover everyday skincare made with premium{" "}
            <br className="hidden xl:block" />
            Ingredients for soft, fresh, and naturally healthy-looking skin
          </p>

          <div className="hero-button mt-8 xl:mt-12">
            <PrimaryButton href="/product-collections">
              Explore Products
            </PrimaryButton>
          </div>
        </div>

        <HeroReviews />
      </div>
    </section>
  );
}
