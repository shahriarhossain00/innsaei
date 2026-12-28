import Image from "next/image";

const location = {
  title: "The Beauty Science",
  address:
    "Chardike Limited, Floor 11 (Lift 10), 163-164, Sonargaon Road, Hatirpool, Dhaka 1205",
  rating: "4.8",
  reviews: "123456 Reviews",
  mapUrl:
    "https://www.google.com/maps/place/Chardike.com/@23.7410684,90.3890206,17z/data=!3m1!4b1!4m6!3m5!1s0x3755b91bb2fafe7d:0x591c855d75df105b!8m2!3d23.7410635!4d90.3915955!16s%2Fg%2F11hnw0hwb0",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=23.7410635,90.3915955",
};

function MapRating() {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[16px] font-medium leading-[26px] tracking-[-0.02em] text-[#2A313A]">
        {location.rating}
      </span>

      <div aria-hidden="true" className="flex shrink-0 items-center gap-[6px]">
        {Array.from({ length: 5 }, (_, index) => (
          <Image
            key={index}
            src="/images/contact-us/contact-star.svg"
            alt=""
            width={18}
            height={18}
            className="size-[18px] shrink-0 object-contain"
          />
        ))}
      </div>

      <span className="whitespace-nowrap text-[14px] font-normal leading-5 tracking-[-0.02em] text-[#2A313A]">
        {location.reviews}
      </span>
    </div>
  );
}

function MapInformationCard() {
  return (
    <div className="absolute top-8 left-8 z-10 flex w-[438px] max-w-[calc(100%-64px)] items-start justify-between gap-12 rounded-xl bg-white p-4 text-[#2A313A]">
      <div className="flex w-full max-w-[283px] min-w-0 flex-col items-start gap-3">
        <div className="flex w-full flex-col items-start gap-2">
          <div className="flex w-full flex-col items-start gap-2">
            <h2 className="text-[20px] font-semibold leading-7 tracking-[-0.02em]">
              {location.title}
            </h2>

            <address className="text-[14px] font-normal not-italic leading-5 tracking-[-0.02em]">
              {location.address}
            </address>
          </div>

          <MapRating />
        </div>

        <a
          href={location.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link inline-flex items-center text-[16px] font-medium leading-[26px] tracking-[-0.02em] text-[#2A313A]"
        >
          View On Map
        </a>
      </div>

      <a
        href={location.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get directions to Chardike Limited"
        className="text-link flex w-[75px] shrink-0 flex-col items-center gap-1 text-center text-[16px] font-normal leading-[26px] tracking-[-0.02em] text-[#2A313A]"
      >
        <Image
          src="/images/contact-us/contact-directions.svg"
          alt=""
          width={24}
          height={24}
          className="size-6 object-contain"
        />

        <span>Directions</span>
      </a>
    </div>
  );
}

export default function ContactMapSection() {
  return (
    <section className="relative isolate w-full pt-20 pb-20 xl:pt-[148px] xl:pb-[100px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_25%,rgba(215,245,244,0.55),transparent_40%)]"
      />

      <div className="site-container">
        <div
          data-reveal
          className="relative mx-auto aspect-[1400/656.25] w-full max-w-[1400px] overflow-hidden rounded-[32px] bg-white ring-[6px] ring-white"
        >
          <Image
            src="/images/contact-us/contact-map.png"
            alt="Map background"
            fill
            sizes="(min-width: 1680px) 1400px, 83.333vw"
            className="object-cover object-center"
          />

          <MapInformationCard />
        </div>
      </div>
    </section>
  );
}
