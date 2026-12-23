import Image from "next/image";
import Link from "next/link";
import { libreBaskerville, libreBaskervilleRegular } from "@/app/fonts";

const customers = [
  {
    image: "/images/homepage/customer-1.png",
    rotation: "-rotate-[6.61deg]",
  },
  {
    image: "/images/homepage/customer-2.png",
    rotation: "rotate-[6.25deg]",
  },
  {
    image: "/images/homepage/customer-3.png",
    rotation: "-rotate-[4.92deg]",
  },
];

// Left Brand Care Card
function BrandCareCard() {
  return (
    <article className="@container relative row-span-2 overflow-hidden rounded-3xl bg-[#F3F2F7]">
      {/* Background Image */}
      <Image
        src="/images/homepage/brand-care.png"
        alt="Two women showcasing Korean skincare"
        fill
        sizes="(min-width: 1920px) 602px, 32vw"
        className="object-contain object-right"
      />

      {/* White Content Card */}
      <div className="absolute inset-y-[3.571%] left-[3.571%] flex w-[55.485%] flex-col items-center justify-between rounded-2xl bg-white pt-[6.122cqw] pb-[3.571cqw] text-center shadow-[0_1px_2px_rgba(179,179,179,0.1)]">
        {/* Heading */}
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

        {/* Skincare Bubbles */}
        <Image
          src="/images/homepage/skincare-bubbles.png"
          alt=""
          width={293}
          height={245}
          sizes="(min-width: 1920px) 293px, 16vw"
          className="h-auto w-[37.372cqw] -translate-x-[1.02cqw]"
        />

        {/* Brand Logo and Description */}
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

// Reusable Green and Blue Feature Card
function BrandFeatureCard({
  title,
  subtitle,
  description,
  icon,
  image,
  decoration,
  href,
  alignRight = false,
}) {
  return (
    <article
      className={`@container relative isolate overflow-hidden rounded-3xl ${
        alignRight ? "bg-[#81CAE4]" : "bg-[#31A65B]"
      }`}
    >
      {/* Blue Card Background */}
      {alignRight && (
        <>
          <div className="absolute inset-0 bg-[#429DB8]" />

          <div className="absolute inset-0 bg-[linear-gradient(120deg,#75BDD4_0%,#429DB8_42%,#429DB8_75%,#54ABC2_100%)]" />

          <div className="absolute -top-[4.267%] left-[4.082%] size-[23.724cqw] rounded-full bg-[#FFD3D4] opacity-70 blur-[11.435cqw]" />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(255,255,255,0.14),transparent_45%)]" />
        </>
      )}

      {/* Decorative Image */}
      {decoration && (
        <Image
          src={decoration}
          alt=""
          width={alignRight ? 464 : 535}
          height={alignRight ? 318 : 692}
          sizes={
            alignRight
              ? "(min-width: 1920px) 232px, 13vw"
              : "(min-width: 1920px) 535px, 28vw"
          }
          className={`pointer-events-none absolute h-auto mix-blend-luminosity ${
            alignRight
              ? "right-0 bottom-0 w-[29.592%] opacity-50"
              : "-top-[35.467%] -left-[21.429%] w-[68.24%] rotate-180 opacity-[0.12]"
          }`}
        />
      )}

      {/* Product Image */}
      <Image
        src={image}
        alt=""
        width={alignRight ? 455 : 375}
        height={alignRight ? 455 : 375}
        sizes={
          alignRight
            ? "(min-width: 1920px) 385px, 21vw"
            : "(min-width: 1920px) 375px, 20vw"
        }
        className={`pointer-events-none absolute ${
          alignRight
            ? "top-0 left-0 h-auto w-[49%] object-contain"
            : "top-0 left-[53.699%] h-full w-auto object-cover [mask-image:linear-gradient(to_right,transparent_0%,black_32%)]"
        }`}
      />

      {/* Card Content */}
      <div
        className={`absolute top-[10.133%] flex flex-col gap-[3.061cqw] text-white ${
          alignRight
            ? "right-[5.102%] w-[55.357%] items-end text-right"
            : "left-[5.102%] w-[55.995%] items-start text-left"
        }`}
      >
        {/* Card Icon */}
        <Image
          src={icon}
          alt=""
          width={48}
          height={48}
          className="size-[6.122cqw]"
        />

        {/* Heading and Description */}
        <div className="flex w-full flex-col gap-[1.531cqw]">
          <h3>
            <span className="block text-[3.061cqw] leading-[1.3] font-semibold tracking-[-0.02em]">
              {title}
            </span>

            <span
              className={`${libreBaskerville.className} mt-[0.51cqw] block text-[4.082cqw] leading-[1.3] font-normal ${
                alignRight ? "tracking-normal" : "tracking-[-0.02em]"
              }`}
            >
              {subtitle}
            </span>
          </h3>

          <p className="text-[2.296cqw] leading-[1.444] font-normal tracking-[-0.02em] text-[#F0F1F3]">
            {description}
          </p>
        </div>

        {/* Explore Ingredients Button */}
        <Link
          href={href}
          className="group mt-[1.02cqw] inline-flex items-center gap-[1.531cqw] text-[2.551cqw] leading-[1.4] font-medium tracking-[-0.02em]"
        >
          <span className="underline underline-offset-[0.2em]">
            Explore Ingredients
          </span>

          <Image
            src="/icons/arrow-right.svg"
            alt=""
            width={24}
            height={24}
            className="size-[3.061cqw] brightness-0 invert transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}

// Main Brand Introduction Section
export default function BrandIntroduction() {
  return (
    <section className="bg-[#FBFFF6]">
      <div className="site-container @container">
        <div className="py-[5.5cqw]">
          {/* Section Heading */}
          <div className="flex items-end justify-between gap-8">
            <h2 className="text-[#14153D]">
              <span className="block text-[3.75cqw] leading-[1.3] font-semibold tracking-[-0.02em]">
                Naturally Elevate Your Skin
              </span>

              <span
                className={`${libreBaskerville.className} block text-[4.5cqw] leading-[1.3]`}
              >
                with Korean skincare formula
              </span>
            </h2>

            {/* Customer Rating */}
            <div className="flex shrink-0 items-center gap-5">
              <div className="flex flex-col items-end gap-1">
                <Image
                  src="/icons/rating-stars.svg"
                  alt="5 out of 5 stars"
                  width={76}
                  height={12}
                />

                <p className="whitespace-nowrap text-base leading-7 tracking-[-0.02em] text-[#2D363A]">
                  <span className="text-lg font-medium">5.8M+</span> Happy
                  Customers
                </p>
              </div>

              {/* Customer Images */}
              <div className="flex items-center gap-1">
                {customers.map(({ image, rotation }) => (
                  <Image
                    key={image}
                    src={image}
                    alt=""
                    width={48}
                    height={48}
                    className={`size-12 rounded-[3.84px] border-2 border-white object-cover ${rotation}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Brand Introduction Grid */}
          <div className="mt-[3cqw] grid aspect-[1600/784] grid-cols-2 grid-rows-2 gap-x-[2cqw] gap-y-[2.125cqw]">
            {/* Left Card */}
            <BrandCareCard />

            {/* Green Card */}
            <BrandFeatureCard
              title="100% Natural"
              subtitle={
                <>
                  <span
                    className={`${libreBaskervilleRegular.className} not-italic`}
                  >
                    &amp;
                  </span>{" "}
                  Non Harmful Ingredients
                </>
              }
              description="Discover everyday skincare made with premium Ingredients for soft, fresh, and naturally healthy-looking skin"
              icon="/icons/leaf.svg"
              image="/images/homepage/natural-ingredients.png"
              decoration="/images/homepage/natural-decoration.png"
              href="/ingredients"
            />

            {/* Blue Card */}
            <BrandFeatureCard
              title="Loved by Millions"
              subtitle="Made for Every Skin"
              description="Discover everyday skincare made with premium Ingredients for soft, fresh, and naturally healthy looking skin"
              icon="/icons/water-drop.svg"
              image="/images/homepage/every-skin-product.png"
              decoration="/images/homepage/every-skin-decoration.png"
              href="/ingredients"
              alignRight
            />
          </div>
        </div>
      </div>
    </section>
  );
}
