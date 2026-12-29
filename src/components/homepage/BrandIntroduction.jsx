import { isPageVisible } from "@/data/pageVisibility";
import Image from "next/image";
import Link from "next/link";
import { libreBaskerville, libreBaskervilleRegular } from "@/app/fonts";
import SectionHeading from "@/components/ui/SectionHeading";
import { getBrandIntroduction, withDefaults } from "@/services/api";

const defaultContent = {
  hero_title: "Naturally Elevate Your Skin",
  hero_subtitle: "with Korean skincare formula",
  rating_text: "5.8M+ Happy Customers",
  avatar1: "/images/homepage/customer-1.png",
  avatar2: "/images/homepage/customer-2.png",
  avatar3: "/images/homepage/customer-3.png",
  card_title1: "Korean care for \nevery skin",
  card_desc1:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
  card_image1: "/images/homepage/brand-care.png",
  card_brand1: "Innsaei",
  card_brand_desc1:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore",
  card_title2: "100% Natural",
  card_subtitle2: "& Non Harmful Ingredients",
  card_desc2:
    "Discover everyday skincare made with premium Ingredients for soft, fresh, and naturally healthy-looking skin",
  card_image2: "/images/homepage/natural-ingredients.png",
  card_link_text2: "Explore Ingredients",
  card_link_url2: "/ingredients",
  card_title3: "Loved by Millions",
  card_subtitle3: "Made for Every Skin",
  card_desc3:
    "Discover everyday skincare made with premium Ingredients for soft, fresh, and naturally healthy looking skin",
  card_image3: "/images/homepage/every-skin-product.png",
  card_link_text3: "Explore Products",
  card_link_url3: "/product",
};

const customerRotations = [
  "-rotate-[6.61deg]",
  "rotate-[6.25deg]",
  "-rotate-[4.92deg]",
];

function BrandCareCard({ content }) {
  return (
    <article
      data-no-animation
      className="@container relative aspect-square overflow-hidden rounded-2xl md:col-span-2 xl:col-span-1 xl:row-span-2 xl:aspect-auto xl:rounded-3xl bg-[#F3F2F7]"
    >
      <Image
        src={content.card_image1}
        alt=""
        fill
        sizes="(min-width: 1920px) 602px, (min-width: 1280px) 32vw, 80vw"
        className="pointer-events-none object-contain object-right !scale-100"
      />

      <div className="group absolute inset-y-[3.571%] left-[3.571%] flex w-[55.485%] flex-col items-center justify-between overflow-hidden rounded-2xl bg-white pt-[6.122cqw] pb-[3.571cqw] text-center shadow-[0_1px_2px_rgba(179,179,179,0.1)] transition-[transform,box-shadow] duration-500 ease-out motion-safe:hover:-translate-y-1.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.14)]">
        <div className="flex w-full flex-col items-center gap-[2.041cqw]">
          <h3 className="bg-linear-to-b from-[#78D0A1] to-[#005527] bg-clip-text text-[5.612cqw] leading-[1.2] font-bold whitespace-pre-line text-transparent">
            {content.card_title1}
          </h3>

          <p className="w-[91%] text-[max(2.296cqw,11px)] leading-[1.3] md:leading-[1.556] tracking-[-0.02em] text-[#007235]">
            {content.card_desc1}
          </p>
        </div>

        <Image
          src="/images/homepage/skincare-bubbles.png"
          alt=""
          width={293}
          height={245}
          sizes="(min-width: 1920px) 293px, 16vw"
          className="h-auto w-[37.372cqw] -translate-x-[1.02cqw] transition-transform duration-700 ease-out motion-safe:group-hover:scale-110"
        />

        <div className="flex w-[90.8%] flex-col items-center gap-[0.765cqw]">
          <Image
            src="/logos/innsaei-dark.svg"
            alt={content.card_brand1}
            width={114}
            height={40}
            className="h-auto w-[14.54cqw]"
          />

          <p className="hidden text-[1.786cqw] md:block leading-[1.43] tracking-[-0.02em] text-[#525D65]">
            {content.card_brand_desc1}
          </p>
        </div>
      </div>
    </article>
  );
}

function BrandFeatureCard({
  title,
  subtitle,
  description,
  icon,
  image,
  href,
  linkLabel,
  alignRight = false,
}) {
  const hasLink = isPageVisible(href);

  return (
    <article
      className={`hover-card @container relative isolate aspect-[361/173] cursor-default overflow-hidden rounded-xl md:aspect-[352/257] md:rounded-2xl xl:aspect-auto xl:rounded-3xl ${
        alignRight ? "bg-[#81CAE4]" : "bg-[#31A65B]"
      }`}
    >
      {alignRight ? (
        <>
          <div className="absolute inset-0 bg-[#429DB8]" />

          <div className="absolute inset-0 bg-[linear-gradient(120deg,#75BDD4_0%,#429DB8_42%,#429DB8_75%,#54ABC2_100%)]" />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(255,255,255,0.14),transparent_45%)]" />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle 19cqw at 16% 21%, rgba(255,211,212,0.78), rgba(255,224,233,0.32) 48%, transparent 100%)",
            }}
          />

          <Image
            src="/images/homepage/every-skin-decoration.png"
            alt=""
            width={464}
            height={318}
            sizes="(min-width: 1920px) 232px, 13vw"
            className="pointer-events-none absolute right-0 bottom-0 h-auto w-[29.592%] opacity-50 mix-blend-luminosity"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 0% 54%, transparent 12.7cqw, rgba(135,243,166,0.06) 13cqw 20cqw, rgba(135,243,166,0.12) 20.3cqw 33.5cqw, transparent 33.8cqw)",
          }}
        />
      )}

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
        className={`hover-image pointer-events-none absolute ${
          alignRight
            ? "top-0 left-0 h-auto w-[49%] object-contain md:max-xl:-left-[9%] md:max-xl:h-full md:max-xl:w-auto"
            : "top-0 left-[53.699%] md:max-xl:left-[42%] h-full w-auto object-cover [mask-image:linear-gradient(to_right,transparent_0%,black_32%)]"
        }`}
      />

      <div
        className={`absolute flex flex-col gap-[2cqw] md:gap-[3.061cqw] text-white ${
          hasLink ? "top-[10.133%]" : "inset-y-0 justify-center"
        } ${
          alignRight
            ? "right-[5.102%] w-[60%] xl:w-[55.357%] items-end text-right"
            : "left-[5.102%] w-[60%] md:w-[76%] xl:w-[55.995%] items-start text-left"
        }`}
      >
        <Image
          src={icon}
          alt=""
          width={48}
          height={48}
          className="hover-icon size-6 md:size-8 xl:size-[6.122cqw]"
        />

        <div className="flex w-full flex-col gap-[1.531cqw]">
          <h3>
            <span className="block text-sm leading-[1.3] md:text-lg md:leading-[1.3] xl:text-[3.061cqw] xl:leading-[1.3] font-semibold tracking-[-0.02em]">
              {title}
            </span>

            <span
              className={`${libreBaskerville.className} mt-[0.51cqw] block text-sm leading-[1.3] md:text-xl md:leading-[1.3] xl:text-[4.082cqw] xl:leading-[1.3] font-normal ${
                alignRight ? "tracking-normal" : "tracking-[-0.02em]"
              }`}
            >
              {subtitle}
            </span>
          </h3>

          <p className="text-[10px] leading-[13px] font-normal md:text-sm md:leading-[21px] xl:text-[2.296cqw] xl:leading-[1.444] tracking-[-0.02em] text-[#F0F1F3]">
            {description}
          </p>
        </div>

        {hasLink && (
          <Link
            href={href}
            className="mt-[1.02cqw] inline-flex w-fit cursor-pointer items-center gap-[1.531cqw] text-[10px] leading-[1.4] font-medium md:text-sm md:leading-[1.4] xl:text-[2.551cqw] xl:leading-[1.4] tracking-[-0.02em]"
          >
            <span className="underline underline-offset-[0.2em]">
              {linkLabel}
            </span>

            <Image
              src="/icons/arrow-right.svg"
              alt=""
              width={24}
              height={24}
              className="size-3 brightness-0 md:size-5 xl:size-[3.061cqw] invert"
            />
          </Link>
        )}
      </div>
    </article>
  );
}

function IngredientSubtitle({ text }) {
  if (!text.startsWith("&")) return text;

  return (
    <>
      <span className={libreBaskervilleRegular.className + " not-italic"}>
        &amp;
      </span>
      {text.slice(1)}
    </>
  );
}

export default async function BrandIntroduction() {
  const data = await getBrandIntroduction();
  const content = withDefaults(data, defaultContent);
  const [ratingCount, ...ratingLabel] = content.rating_text.split(" ");

  return (
    <section className="bg-[#FBFFF6]">
      <div className="site-container @container">
        <div className="py-8 md:pt-12 xl:py-[5.5cqw]">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
            <SectionHeading
              title={content.hero_title}
              accent={content.hero_subtitle}
            />

            <div className="flex shrink-0 items-center justify-between gap-5 md:max-xl:flex-col-reverse md:max-xl:items-end md:max-xl:gap-2">
              <div className="flex flex-col gap-1 md:items-end">
                <Image
                  src="/icons/rating-stars.svg"
                  alt="5 out of 5 stars"
                  width={76}
                  height={12}
                  className="h-auto w-[52px] xl:w-[76px]"
                />

                <p className="text-sm leading-5 tracking-[-0.02em] whitespace-nowrap text-[#2D363A] xl:text-base xl:leading-7">
                  <span className="font-medium xl:text-lg">{ratingCount}</span>{" "}
                  {ratingLabel.join(" ")}
                </p>
              </div>

              <div className="flex items-center gap-1">
                {customerRotations.map((rotation, index) => (
                  <Image
                    key={rotation}
                    src={content["avatar" + (index + 1)]}
                    alt=""
                    width={48}
                    height={48}
                    className={
                      "size-7 rounded-[3.84px] border-2 border-white object-cover md:size-9 xl:size-12 " +
                      rotation
                    }
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2 md:gap-4 xl:mt-[3cqw] xl:aspect-[1600/784] xl:grid-rows-2 xl:gap-x-[2cqw] xl:gap-y-[2.125cqw]">
            <BrandCareCard content={content} />

            <BrandFeatureCard
              title={content.card_title2}
              subtitle={<IngredientSubtitle text={content.card_subtitle2} />}
              description={content.card_desc2}
              icon="/icons/leaf.svg"
              image={content.card_image2}
              href={content.card_link_url2}
              linkLabel={content.card_link_text2}
            />

            <BrandFeatureCard
              title={content.card_title3}
              subtitle={content.card_subtitle3}
              description={content.card_desc3}
              icon="/icons/water-drop.svg"
              image={content.card_image3}
              href={content.card_link_url3}
              linkLabel={content.card_link_text3}
              alignRight
            />
          </div>
        </div>
      </div>
    </section>
  );
}
