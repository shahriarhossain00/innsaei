import Image from "next/image";
import { getStoreLogos } from "@/services/api";

const defaultBrands = [
  { name: "Chardike", logo: "/logos/chardike_logo.png", width: 482 },
  { name: "Arogga", logo: "/logos/arogga_logo.png", width: 192 },
  { name: "Shwapno", logo: "/logos/shopno_logo.png", width: 183 },
  { name: "AKS Pharmacy", logo: "/logos/aks_logo.png", width: 267 },
  {
    name: "Shajgoj",
    logo: "/logos/shajgoj_logo.png",
    icon: "/logos/shajgoj_logo_small.png",
    width: 523,
  },
  { name: "Daraz", logo: "/logos/daraz_logo.png", width: 265 },
];

const logoSize = "h-6 w-auto xl:h-[2.5vw] xl:max-h-12";

function getBrands(stores) {
  const brands = stores
    .filter(({ image }) => image)
    .map(({ title, image }) => ({ name: title, logo: image, width: 300 }));

  return brands.length > 0 ? brands : defaultBrands;
}

export default async function BrandPartners() {
  const brands = getBrands(await getStoreLogos());

  return (
    <section className="py-6 md:py-8 xl:pt-[4.5vw] xl:pb-0">
      <p className="mb-2 text-center text-xs leading-5 tracking-[-0.02em] text-[#1A1A1A] xl:mb-4 xl:text-lg xl:leading-7">
        Find us on
      </p>

      <div data-reveal className="no-scrollbar -my-3 overflow-x-auto py-3">
        <ul className="mx-auto flex w-max items-center gap-6 px-4 md:gap-8 xl:gap-[3.33vw]">
          {brands.map(({ name, logo, icon, width }) => (
            <li
              key={logo}
              className="brand-logo flex shrink-0 items-center gap-2"
            >
              {icon && (
                <Image
                  src={icon}
                  alt=""
                  width={96}
                  height={96}
                  className={logoSize}
                />
              )}

              <Image
                src={logo}
                alt={name}
                width={width}
                height={96}
                className={logoSize}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
