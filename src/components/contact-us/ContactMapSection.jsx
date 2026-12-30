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
    <div className="flex items-center gap-1.5 md:gap-2">
      <span className="text-[12px] font-medium leading-4 tracking-[-0.02em] text-[#2A313A] md:text-[14px] md:leading-5 xl:text-[16px] xl:leading-[26px]">
        {location.rating}
      </span>

      <div
        aria-hidden="true"
        className="flex shrink-0 items-center gap-[3px] md:gap-1 xl:gap-[6px]"
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Image
            key={index}
            src="/images/contact-us/contact-star.svg"
            alt=""
            width={18}
            height={18}
            className="size-[10px] shrink-0 object-contain md:size-4 xl:size-[18px]"
          />
        ))}
      </div>

      <span className="whitespace-nowrap text-[10px] font-normal leading-[14px] tracking-[-0.02em] text-[#2A313A] md:text-[12px] md:leading-5 xl:text-[14px]">
        {location.reviews}
      </span>
    </div>
  );
}

function MapInformationCard({ data }) {
  return (
    <div className="absolute top-2 left-2 z-10 flex w-[266px] max-w-[calc(100%-16px)] items-start justify-between gap-[18px] rounded-lg bg-white p-2 text-[#2A313A] md:top-4 md:left-4 md:w-[355px] md:max-w-[calc(100%-32px)] md:gap-[15px] md:rounded-xl md:p-3 xl:top-8 xl:left-8 xl:w-[438px] xl:max-w-[calc(100%-64px)] xl:gap-12 xl:p-4">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1 md:gap-2 xl:max-w-[283px] xl:gap-3">
        <div className="flex w-full flex-col items-start gap-1 md:gap-2">
          <div className="flex w-full flex-col items-start gap-1 md:gap-2">
            <h2 className="text-[12px] font-semibold leading-4 tracking-[-0.02em] md:text-[18px] md:leading-[26px] xl:text-[20px] xl:leading-7">
              {location.title}
            </h2>

            <address className="line-clamp-2 text-[10px] font-normal not-italic leading-4 tracking-[-0.02em] md:line-clamp-none md:text-[12px] md:leading-5 xl:text-[14px]">
              {data?.location_address || location.address}
            </address>
          </div>

          <MapRating />
        </div>

        <a
          href={data?.map_link || location.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link hidden items-center text-[14px] font-medium leading-[26px] tracking-[-0.02em] text-[#2A313A] md:inline-flex xl:text-[16px]"
        >
          View On Map
        </a>
      </div>

      <a
        href={location.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get directions to Chardike Limited"
        className="text-link flex w-[48px] shrink-0 flex-col items-center gap-1 text-center text-[10px] font-normal leading-[14px] tracking-[-0.02em] text-[#2A313A] md:w-[65px] md:text-[14px] md:leading-5 xl:w-[75px] xl:text-[16px] xl:leading-[26px]"
      >
        <Image
          src="/images/contact-us/contact-directions.svg"
          alt=""
          width={24}
          height={24}
          className="size-3 object-contain md:size-5 xl:size-6"
        />

        <span>Directions</span>
      </a>
    </div>
  );
}

export default function ContactMapSection({ data }) {
  return (
    <section className="relative isolate w-full pt-8 pb-12 md:pt-12 md:pb-12 xl:pt-[148px] xl:pb-[100px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_25%,rgba(215,245,244,0.55),transparent_40%)]"
      />

      <div className="site-container">
        <div
          data-reveal
          className="relative mx-auto aspect-[1400/656.25] w-full max-w-[1400px] overflow-hidden rounded-lg bg-white ring-4 ring-white md:rounded-2xl md:ring-[6px] xl:rounded-[32px]"
        >
          <Image
            src="/images/contact-us/contact-map.png"
            alt="Map background"
            fill
            sizes="(min-width: 1680px) 1400px, (min-width: 1280px) 83.333vw, (min-width: 768px) calc(100vw - 48px), calc(100vw - 32px)"
            className="object-cover object-center"
          />

          <MapInformationCard data={data} />
        </div>
      </div>
    </section>
  );
}
