import { socialUrls } from "@/data/socialLinks";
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
    href: socialUrls.Facebook,
  },
  {
    name: "TikTok",
    icon: "/icons/tiktok.svg",
    href: socialUrls.TikTok,
  },
  {
    name: "Instagram",
    icon: "/icons/instagram.svg",
    href: socialUrls.Instagram,
  },
  {
    name: "X",
    icon: "/icons/x.svg",
    href: socialUrls.X,
  },
];

function FooterNavigation() {
  return (
    <nav aria-label="Footer navigation">
      <ul
        className={`${poppins.className} flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-[15px] font-normal max-[380px]:text-[13px] md:gap-x-5 md:text-base xl:gap-x-8 xl:text-xl`}
      >
        {footerLinks.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="footer-link underline underline-offset-[3px] md:max-xl:no-underline"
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
          >
            <Image
              src={icon}
              alt=""
              width={48}
              height={48}
              className="size-7 xl:size-12"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

function ListingFooterColumns() {
  return (
    <div className="grid grid-cols-3 gap-8 lg:gap-12 xl:gap-16">
      <div className="flex flex-col items-start gap-4">
        <h3 className="font-serif text-2xl italic leading-[1.3]">Navigation</h3>

        <ul className={`${poppins.className} flex flex-col gap-4 text-xl`}>
          {footerLinks.map(({ label, href }) => (
            <li key={label}>
              <Link href={href} className="footer-link">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col items-start gap-6">
        <h3 className="font-serif text-2xl italic leading-[1.3]">Support</h3>

        <ul className="flex flex-col gap-4 text-xl">
          <li>
            <Link href="/privacy-policy" className="footer-link">
              Privacy Policy
            </Link>
          </li>

          <li>
            <Link href="/terms-and-conditions" className="footer-link">
              Terms & Condition
            </Link>
          </li>
        </ul>
      </div>

      <div className="flex flex-col items-start gap-6">
        <h3 className="font-serif text-2xl italic leading-[1.3]">Contact</h3>

        <div className="flex flex-col gap-4 text-lg">
          <a href="mailto:info@innsaei.skin" className="footer-link">
            info@innsaei.skin
          </a>

          <a href="tel:+8801959499234" className="footer-link">
            +8801959499234
          </a>
        </div>
      </div>
    </div>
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

export default function Footer({ variant = "home" }) {
  const isListing = variant === "listing";

  return (
    <footer
      className={`overflow-hidden bg-[#F4F3EF] pt-6 text-[#1A1A1A] md:pt-8 ${
        isListing ? "xl:pt-12" : "xl:pt-16"
      }`}
    >
      <div className="site-container">
        {isListing && (
          <div className="hidden grid-cols-2 items-start gap-12 xl:grid">
            <div className="flex flex-col items-start gap-12">
              <p className="max-w-[545px] text-xl leading-7 tracking-[-0.02em]">
                Discover everyday skincare made with premium
                <br />
                Ingredients for soft, fresh, and naturally healthy-looking skin
              </p>

              <SocialLinks />
            </div>

            <ListingFooterColumns />
          </div>
        )}

        <div
          className={`flex flex-col gap-4 md:gap-8 xl:gap-12 ${
            isListing ? "xl:hidden" : ""
          }`}
        >
          <div className="flex flex-col-reverse items-center justify-between gap-8 md:flex-row md:gap-5">
            <p className="max-w-[545px] text-center text-sm leading-5 tracking-[-0.02em] md:max-w-[290px] md:text-left md:text-base md:leading-[26px] xl:max-w-[545px] xl:text-xl xl:leading-7">
              Discover everyday skincare made with premium
              <br className="hidden xl:block" /> Ingredients for soft, fresh,
              and naturally healthy-looking skin
            </p>

            <FooterNavigation />
          </div>

          <div className="flex flex-col items-center justify-center gap-4 xl:gap-6">
            <a
              href="mailto:info@innsaei.skin"
              className="footer-link text-sm leading-7 font-medium tracking-[-0.02em] xl:text-lg"
            >
              info@innsaei.skin
            </a>

            <SocialLinks />
          </div>
        </div>
      </div>

      <div className="mt-6 xl:mt-[min(2.708vw,52px)]">
        <FooterArtwork />
      </div>
    </footer>
  );
}
