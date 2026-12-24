import Image from "next/image";

const features = [
  "Daily Sun Protection",
  "Lightweight Non-Sticky Feel",
  "No Heavy White Cast",
  "Skin-Comfort Formula",
  "Made for Humid Days",
  "Easy Routine Fit",
];

function PlusIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 8v8M8 12h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function InsideFormula() {
  return (
    <section className="w-full bg-white px-5 py-16 md:px-10 md:py-20 lg:px-20">
      
      <div className="mb-12 text-center md:mb-16">
        <h2 className="text-[38px] font-semibold tracking-tight text-[#14153D] md:text-[60px]">
          Inside the Formula
        </h2>

        <p className="mt-1 font-serif text-[42px] italic text-[#14153D] md:text-[72px]">
          Beyond the Freshness
        </p>
      </div>

      {/* Main Panel */}
      <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center overflow-hidden rounded-[24px] px-6 py-10 md:aspect-[1.76/1] md:min-h-0 md:grid-cols-[42%_58%] md:px-16 md:py-12">
        {/* Background */}
        <Image
          src="/images/product-details/formula-background.png"
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 100vw, 90vw"
          className="absolute inset-0 z-0 object-cover"
        />

        {/* Features */}
        <div className="relative z-10 flex w-full flex-col items-start justify-center gap-8 md:gap-9">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex min-h-16 items-center gap-3 rounded-full bg-white px-4 py-2 shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:scale-[1.03]"
            >
              <PlusIcon />

              <span className="whitespace-nowrap text-[18px] font-medium text-[#292929] md:text-[24px]">
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* Product Image */}
        <div className="relative z-10 mt-8 h-[300px] w-full md:mt-0 md:h-full">
          <Image
            src="/images/product-details/formula-products.png"
            alt="Morecore skincare serum and sunscreen"
            fill
            sizes="(max-width: 768px) 90vw, 58vw"
            className="scale-[1.05] object-contain object-center"
          />
        </div>
      </div>
    </section>
  );
}
