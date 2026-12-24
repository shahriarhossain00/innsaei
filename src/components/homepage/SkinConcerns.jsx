import Image from "next/image";
import Link from "next/link";
import { libreBaskerville, libreBaskervilleMedium } from "@/app/fonts";

const skinConcerns = [
  {
    id: 1,
    title: "Signs of Aging",
    image: "/images/homepage/signs-of-aging.png",
    description:
      "Advanced age support designed to target fine lines, wrinkles, crow’s feet, and other visible signs of ageing.",
    href: "/product-collections?concern=signs-of-aging",
  },
  {
    id: 2,
    title: "Hydration",
    image: "/images/homepage/hydration.png",
    imageClass: "origin-top scale-[1.25]",
    description:
      "Hydrating technologies to combat dryness and dehydration, and support skin barrier balance.",
    href: "/product-collections?concern=hydration",
  },
  {
    id: 3,
    title: "Uneven Skin Tone",
    image: "/images/homepage/uneven-skin-tone.png",
    description:
      "Target irregularities in skin texture and tone, to promote a balanced and visibly uniform appearance to the skin.",
    href: "/product-collections?concern=uneven-skin-tone",
  },
  {
    id: 4,
    title: "Signs of Congestion",
    image: "/images/homepage/signs-of-congestion.png",
    description:
      "Support skin clarity and help refine the appearance of congestion often associated with blemish-prone skin.",
    href: "/product-collections?concern=signs-of-congestion",
  },
];

function SkinConcernCard({ concern }) {
  const { title, image, imageClass = "", description, href } = concern;

  return (
    <article className="concern-card">
      <Link href={href} className="group flex flex-col gap-6 rounded-2xl">
        <div className="concern-image relative aspect-[376/618.5] w-full overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-[0_103px_41px_rgba(143,143,143,0.01),0_58px_35px_rgba(143,143,143,0.05),0_26px_26px_rgba(143,143,143,0.09),0_6px_14px_rgba(143,143,143,0.1)]">
          <div className="concern-zoom absolute inset-0">
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1920px) 376px, (min-width: 1024px) 21vw, (min-width: 640px) 45vw, 90vw"
              className={`object-cover ${imageClass}`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3
            className={`${libreBaskervilleMedium.className} text-xl leading-[1.3] font-medium tracking-[-0.02em] text-[#2A313A] underline-offset-[3px] group-focus-visible:text-[#009344] group-focus-visible:underline xl:text-2xl`}
          >
            {title}
          </h3>

          <p className="text-base leading-7 font-normal tracking-[-0.02em] text-[#475263] xl:text-lg">
            {description}
          </p>
        </div>
      </Link>
    </article>
  );
}

export default function SkinConcerns() {
  return (
    <section className="bg-[#FBFFF6]">
      <div className="site-container @container">
        <div className="flex flex-col gap-10 py-16 lg:gap-[4cqw] lg:py-[5.5cqw]">
          <h2 className="text-center text-[#14153D]">
            <span className="block text-3xl leading-[1.3333] font-semibold tracking-[-0.02em] md:text-5xl lg:text-[3.75cqw]">
              Find Skincare Solution
            </span>

            <span
              className={`${libreBaskerville.className} block text-[36px] leading-[1.4444] font-normal md:text-[54px] lg:text-[4.5cqw]`}
            >
              For Every Skin Concern
            </span>
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[2cqw]">
            {skinConcerns.map((concern) => (
              <SkinConcernCard key={concern.id} concern={concern} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
