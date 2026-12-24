import Image from "next/image";

const brands = [
  {
    name: "Chardike",
    logo: "/logos/chardike_logo.png",
    width: 150,
  },
  {
    name: "Arogga",
    logo: "/logos/arogga_logo.png",
    width: 75,
  },
  {
    name: "Shopno",
    logo: "/logos/shopno_logo.png",
    width: 65,
  },
  {
    name: "AKS Pharmacy",
    logo: "/logos/aks_logo.png",
    width: 85,
  },
  {
    name: "Shajgoj",
    logo: "/logos/shajgoj_logo.png",
    icon: "/logos/shajgoj_logo_small.png",
    width: 150,
  },
  {
    name: "Daraz",
    logo: "/logos/daraz_logo.png",
    width: 85,
  },
];

export default function BrandPartners() {
  return (
    <section className="w-full bg-white px-5 py-8 md:px-10 md:py-10">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-3 text-center text-[12px] text-[#1A1A1A]">
          Find us on
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 md:gap-x-12 lg:gap-x-16">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex shrink-0 items-center justify-center"
            >
              {brand.icon && (
                <Image
                  src={brand.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="mr-2 h-5 w-auto object-contain"
                />
              )}

              <Image
                src={brand.logo}
                alt={brand.name}
                width={brand.width}
                height={45}
                className="h-auto max-h-[38px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
