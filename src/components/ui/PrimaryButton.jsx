import Image from "next/image";
import Link from "next/link";

export default function PrimaryButton({ href, children }) {
  return (
    <Link
      href={href}
      className="primary-button inline-flex h-11 w-fit items-center gap-2 py-2 pr-3 pl-5 text-base leading-7 font-medium tracking-[-0.02em] text-white md:h-12 xl:h-14 xl:gap-2.5 xl:py-2.5 xl:pl-6 xl:text-lg"
    >
      {children}

      <Image src="/icons/arrow-right.svg" alt="" width={24} height={24} />
    </Link>
  );
}
