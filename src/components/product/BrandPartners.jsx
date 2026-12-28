import Image from "next/image";

const brands = [
  { name: "Chardike", logo: "chardike_logo.png", width: 482 },
  { name: "Arogga", logo: "arogga_logo.png", width: 192 },
  { name: "Shwapno", logo: "shopno_logo.png", width: 183 },
  { name: "AKS Pharmacy", logo: "aks_logo.png", width: 267 },
  {
    name: "Shajgoj",
    logo: "shajgoj_logo.png",
    icon: "shajgoj_logo_small.png",
    width: 523,
  },
  { name: "Daraz", logo: "daraz_logo.png", width: 265 },
];

const logoSize = "h-6 w-auto xl:h-[2.5vw] xl:max-h-12";

export default function BrandPartners() {
  return (
    <section className="py-6 md:py-8 xl:pt-[4.5vw] xl:pb-0">
      <p className="mb-2 text-center text-xs leading-5 tracking-[-0.02em] text-[#1A1A1A] xl:mb-4 xl:text-lg xl:leading-7">
        Find us on
      </p>

      <div data-reveal className="no-scrollbar -my-3 overflow-x-auto py-3">
        <ul className="mx-auto flex w-max items-center gap-6 px-4 md:gap-8 xl:gap-[3.33vw]">
          {brands.map(({ name, logo, icon, width }) => (
            <li
              key={name}
              className="brand-logo flex shrink-0 items-center gap-2"
            >
              {icon && (
                <Image
                  src={`/logos/${icon}`}
                  alt=""
                  width={96}
                  height={96}
                  className={logoSize}
                />
              )}

              <Image
                src={`/logos/${logo}`}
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
