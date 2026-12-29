import Image from "next/image";
import Link from "next/link";
import { libreBaskervilleMedium } from "@/app/fonts";
import SectionHeading from "@/components/ui/SectionHeading";

import {
  getSkinConcernHeading,
  getSkinConcernItems,
  withDefaults,
} from "@/services/api";

const defaultHeading = {
  title: "Find Skincare Solution",
  subtitle: "For Every Skin Concern",
};

const skinConcerns = [
  {
    id: 1,
    title: "Signs of Aging",
    image: "/images/homepage/signs-of-aging.png",
    description:
      "Advanced age support designed to target fine lines, wrinkles, crow’s feet, and other visible signs of ageing.",
    href: "/product?concern=signs-of-aging",
  },
  {
    id: 2,
    title: "Hydration",
    image: "/images/homepage/hydration.png",
    imageClass: "origin-top scale-[1.25]",
    description:
      "Hydrating technologies to combat dryness and dehydration, and support skin barrier balance.",
    href: "/product?concern=hydration",
  },
  {
    id: 3,
    title: "Uneven Skin Tone",
    image: "/images/homepage/uneven-skin-tone.png",
    description:
      "Target irregularities in skin texture and tone, to promote a balanced and visibly uniform appearance to the skin.",
    href: "/product?concern=uneven-skin-tone",
  },
  {
    id: 4,
    title: "Signs of Congestion",
    image: "/images/homepage/signs-of-congestion.png",
    description:
      "Support skin clarity and help refine the appearance of congestion often associated with blemish-prone skin.",
    href: "/product?concern=signs-of-congestion",
  },
];

function SkinConcernCard({ concern }) {
  const { title, image, imageClass = "", description, href } = concern;

  return (
    <article className="concern-card w-[206px] shrink-0 snap-start md:w-[247px] xl:w-auto">
      <Link
        href={href}
        className="group flex flex-col gap-4 md:gap-5 xl:gap-6 rounded-2xl"
      >
        <div className="concern-image relative aspect-[376/618.5] w-full overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-[0_103px_41px_rgba(143,143,143,0.01),0_58px_35px_rgba(143,143,143,0.05),0_26px_26px_rgba(143,143,143,0.09),0_6px_14px_rgba(143,143,143,0.1)]">
          <div className="concern-zoom absolute inset-0">
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1920px) 376px, (min-width: 1280px) 21vw, 247px"
              className={`object-cover ${imageClass}`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 xl:gap-3">
          <h3
            className={`${libreBaskervilleMedium.className} text-base leading-[1.3] font-medium md:text-xl md:leading-[1.3] tracking-[-0.02em] text-[#2A313A] underline-offset-[3px] group-focus-visible:text-[#009344] group-focus-visible:underline xl:text-2xl xl:leading-[1.3]`}
          >
            {title}
          </h3>

          <p className="text-xs leading-5 font-normal tracking-[-0.02em] text-[#475263] md:text-sm md:leading-[22px] xl:text-lg xl:leading-7">
            {description}
          </p>
        </div>
      </Link>
    </article>
  );
}

function getActiveConcerns(items) {
  const concerns = items
    .filter((item) => item.is_active && item.image)
    .sort((first, second) => first.display_order - second.display_order)
    .map((item) => ({
      ...item,
      href:
        "/product?concern=" +
        item.title.trim().toLowerCase().replaceAll(" ", "-"),
    }));

  return concerns.length > 0 ? concerns : skinConcerns;
}

export default async function SkinConcerns() {
  const [data, items] = await Promise.all([
    getSkinConcernHeading(),
    getSkinConcernItems(),
  ]);
  const heading = withDefaults(data, defaultHeading);

  return (
    <section className="bg-[#FBFFF6]">
      <div className="site-container @container">
        <div className="flex flex-col gap-6 py-8 md:gap-8 md:py-12 xl:gap-[4cqw] xl:py-[5.5cqw]">
          <SectionHeading
            relaxed
            title={heading.title}
            accent={heading.subtitle}
            className="text-center"
          />

          <div className="no-scrollbar -mx-4 flex snap-x scroll-px-4 gap-[22px] overflow-x-auto px-4 md:-mx-6 md:scroll-px-6 md:gap-6 md:px-6 xl:mx-0 xl:grid xl:grid-cols-4 xl:gap-[2cqw] xl:overflow-visible xl:px-0">
            {getActiveConcerns(items).map((concern) => (
              <SkinConcernCard key={concern.id} concern={concern} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
