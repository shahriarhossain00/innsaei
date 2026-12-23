import Image from "next/image";
import Link from "next/link";
import { libreBaskerville } from "@/app/fonts";
import ProductCard from "@/components/ui/ProductCard";

const products = [
  {
    id: 1,
    name: "Innsaei Salicylic Acid Acne Solution Cleanser 250ml",
    image: "/images/homepage/sunscreen.png",
    imageAlt: "Innsaei Lightweight UV Sunscreen SPF 50+",
    description: "Plumps, smooths, oil control",
    price: 195,
    volume: "250ml",
    rating: 5,
    badge: "New Arrival",
    href: "/product-details/sunscreen",
  },
  {
    id: 2,
    name: "Innsaei Salicylic Acid Acne Solution Cleanser 250ml",
    image: "/images/homepage/acne-cleanser.png",
    imageAlt: "Innsaei Salicylic Acid Acne Cleansing Foam",
    description: "Plumps, smooths, oil control",
    price: 812,
    volume: "250ml",
    rating: 5,
    badge: "New Arrival",
    href: "/product-details/acne-cleanser",
  },
  {
    id: 3,
    name: "Innsaei Salicylic Acid Acne Solution Cleanser 250ml",
    image: "/images/homepage/micellar-water.png",
    imageAlt: "Innsaei Low pH Micellar Cleansing Water",
    description: "Plumps, smooths, oil control",
    price: 571,
    volume: "250ml",
    rating: 5,
    badge: "Bestseller",
    href: "/product-details/micellar-water",
  },
  {
    id: 4,
    name: "Innsaei Salicylic Acid Acne Solution Cleanser 250ml",
    image: "/images/homepage/body-oil.png",
    imageAlt: "Innsaei Pure Radiance Body Oil",
    description: "Plumps, smooths, oil control",
    price: 694,
    volume: "250ml",
    rating: 5,
    badge: "New Arrival",
    href: "/product-details/body-oil",
  },
];

export default function MostLovedProducts() {
  return (
    <section className="bg-white">
      <div className="site-container @container">
        <div className="flex flex-col gap-12 py-16 lg:gap-[3cqw] lg:py-[5.5cqw]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-[#14153D]">
              <span className="block text-3xl leading-[1.3] font-semibold tracking-[-0.02em] md:text-5xl lg:text-[3.75cqw]">
                Most Loved Products
              </span>

              <span
                className={`${libreBaskerville.className} block text-[36px] leading-[1.3] font-normal md:text-[54px] lg:text-[4.5cqw]`}
              >
                For Everyday Skin
              </span>
            </h2>

            <div className="flex max-w-[444px] flex-col items-start gap-4 lg:items-end lg:text-right">
              <p className="text-base leading-7 font-normal tracking-[-0.02em] text-[#2A313A] xl:text-xl">
                Everyday skincare made with premium
                <br />
                Ingredients for soft, fresh, &amp; healthy-looking skin
              </p>

              <Link
                href="/product-collections"
                className="group inline-flex items-center gap-3 text-base leading-7 font-medium tracking-[-0.02em] text-[#004420] xl:text-xl"
              >
                <span className="underline underline-offset-[0.2em]">
                  Explore Products
                </span>

                <Image
                  src="/icons/arrow-right-green.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[2cqw]">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
