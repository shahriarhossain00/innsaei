import NavbarContent from "@/components/layout/NavbarContent";
import { getNavbarLogo } from "@/services/api";

export default async function Navbar({ variant }) {
  const logo = await getNavbarLogo();

  return (
    <NavbarContent
      variant={variant}
      logo={logo?.image ?? "/logos/innsaei.svg"}
    />
  );
}
