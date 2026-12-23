import Image from "next/image";
import Link from "next/link";

export default function PrimaryButton({ href, children }) {
  return (
    <Link
      href={href}
      className="primary-button inline-flex h-14 w-fit items-center gap-2.5 py-2.5 pr-3 pl-6 text-lg leading-7 font-medium tracking-[-0.02em] text-white transition hover:brightness-105"
    >
      {children}

      <Image src="/icons/arrow-right.svg" alt="" width={24} height={24} />
    </Link>
  );
}
