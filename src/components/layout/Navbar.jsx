import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Products", href: "/product-collections" },
  { label: "Brand Story", href: "/brand-story" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Articles", href: "/articles" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Navbar({ variant = "home" }) {
  const isListing = variant === "listing";

  return (
    <header
      className={
        isListing
          ? "site-header relative z-20 w-full bg-white"
          : "site-header absolute inset-x-0 top-6 z-20"
      }
    >
      <div
        className={`site-container flex h-[92px] items-center justify-between ${
          isListing
            ? "rounded-none bg-white px-0"
            : "rounded-[64px] bg-white/90 px-10"
        }`}
      >
        <Link href="/" aria-label="Innsaei Home" className="nav-logo">
          <Image
            src="/logos/innsaei.svg"
            alt="Innsaei"
            width={154}
            height={54}
            className="h-[54px] w-[154.29px]"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-6 text-ink"
        >
          <ul className="flex items-center gap-6">
            {navLinks.map(({ label, href }) => {
              const active = isListing && href === "/product-collections";

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`nav-link text-lg leading-7 font-medium ${
                      active
                        ? "text-[#007235] underline decoration-[#004420] underline-offset-4"
                        : ""
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <label className="flex h-9 w-[164px] items-center gap-2.5 border-b border-ink focus-within:border-primary">
            <Image src="/icons/search.svg" alt="" width={20} height={20} />

            <input
              type="text"
              inputMode="search"
              aria-label="Search for product"
              placeholder="Search for product"
              className="min-w-0 flex-1 bg-transparent text-sm leading-5 font-normal tracking-[-0.02em] outline-none placeholder:text-gray-500"
            />
          </label>
        </nav>
      </div>
    </header>
  );
}
