import Image from "next/image";
import Link from "next/link";

export default function ExploreLink({ className = "" }) {
  return (
    <Link
      href="/product-collections"
      className={`text-link inline-flex items-center gap-3 text-base leading-7 font-medium tracking-[-0.02em] text-[#004420] xl:text-xl ${className}`}
    >
      <span className="underline underline-offset-[0.2em]">
        Explore Products
      </span>

      <Image
        src="/icons/arrow-right-green.svg"
        alt=""
        width={24}
        height={24}
        className="size-5 xl:size-6"
      />
    </Link>
  );
}
