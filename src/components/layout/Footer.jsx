import Image from "next/image";
import Link from "next/link";
import { poppins } from "@/app/fonts";

const footerLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Products",
    href: "/product-collections",
  },
  {
    label: "Ingredients",
    href: "/ingredients",
  },
  {
    label: "About",
    href: "/brand-story",
  },
  {
    label: "Blogs",
    href: "/blogs",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    icon: "/icons/facebook.svg",
    href: "https://www.facebook.com/",
  },
  {
    name: "TikTok",
    icon: "/icons/tiktok.svg",
    href: "https://www.tiktok.com/",
  },
  {
    name: "Instagram",
    icon: "/icons/instagram.svg",
    href: "https://www.instagram.com/",
  },
  {
    name: "X",
    icon: "/icons/x.svg",
    href: "https://x.com/",
  },
];

function FooterNavigation() {
  return (
    <nav aria-label="Footer navigation">
      <ul
        className={`${poppins.className} flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-base font-normal lg:gap-x-8 xl:text-xl`}
      >
        {footerLinks.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="underline underline-offset-[3px] transition-colors duration-300 hover:text-[#009344]"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SocialLinks() {
  return (
    <ul
      aria-label="Social media"
      className="flex items-center justify-center gap-4"
    >
      {socialLinks.map(({ name, icon, href }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="block transition-opacity duration-300 hover:opacity-70"
          >
            <Image
              src={icon}
              alt=""
              width={48}
              height={48}
              className="size-9 md:size-10 xl:size-12"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

function FooterArtwork() {
  return (
    <div className="relative mx-auto aspect-[1920/664] w-full max-w-[1920px] overflow-hidden">
      <div data-reveal className="absolute inset-x-0 top-0 flex justify-center">
        <Image
          src="/logos/innsaei-green.svg"
          alt="Innsaei"
          width={1800}
          height={475}
          sizes="(min-width: 1920px) 1800px, 93.75vw"
          className="h-auto w-[93.75%]"
        />
      </div>

      <div
        data-reveal
        className="absolute inset-x-0 bottom-0 z-10 flex justify-center"
      >
        <Image
          src="/images/homepage/footer-people.png"
          alt="People showcasing Innsaei skincare products"
          width={2172}
          height={724}
          sizes="(min-width: 1920px) 1500px, 78.125vw"
          className="h-auto w-[78.125%]"
        />
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#F4F3EF] pt-12 text-[#1A1A1A] lg:pt-16">
      <div className="site-container">
        <div className="flex flex-col gap-10 lg:gap-12">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:gap-5">
            <p className="max-w-[545px] text-center text-base leading-7 font-normal tracking-[-0.02em] lg:text-left xl:text-xl">
              Discover everyday skincare made with premium
              <br className="hidden xl:block" />
              Ingredients for soft, fresh, and naturally healthy-looking skin
            </p>

            <FooterNavigation />
          </div>

          <div className="flex flex-col items-center justify-center gap-6">
            <a
              href="mailto:info@innsaei.skin"
              className="text-lg leading-7 font-medium tracking-[-0.02em] transition-colors duration-300 hover:text-[#009344]"
            >
              info@innsaei.skin
            </a>

            <SocialLinks />
          </div>
        </div>
      </div>

      <div className="mt-12 lg:mt-[min(2.708vw,52px)]">
        <FooterArtwork />
      </div>
    </footer>
  );
}
