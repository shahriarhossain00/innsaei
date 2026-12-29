import NavbarContent from "@/components/layout/NavbarContent";
import { isPageVisible } from "@/data/pageVisibility";
import { getNavbarLogo, getNavbarMenu } from "@/services/api";

const defaultLinks = [
  { label: "Products", href: "/product" },
  { label: "Brand Story", href: "/brand" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Articles", href: "/articles" },
  { label: "Contact Us", href: "/contact" },
].filter(({ href }) => isPageVisible(href));

function getActiveLinks(menu) {
  const activeTitles = menu
    .filter((item) => item.is_active)
    .map((item) => item.nav_title.trim().toLowerCase());

  const links = defaultLinks.filter(({ label }) =>
    activeTitles.includes(label.toLowerCase()),
  );

  return links.length > 0 ? links : defaultLinks;
}

export default async function Navbar({ variant }) {
  const [logo, menu] = await Promise.all([getNavbarLogo(), getNavbarMenu()]);

  return (
    <NavbarContent
      variant={variant}
      logo={logo?.image ?? "/logos/innsaei.svg"}
      navLinks={getActiveLinks(menu)}
    />
  );
}
