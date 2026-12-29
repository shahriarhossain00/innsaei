"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { libreBaskervilleRegular, libreBaskervilleSemiBold } from "@/app/fonts";
import SectionHeading from "@/components/ui/SectionHeading";
import { withDefaults } from "@/services/api";

const robertFox = {
  name: "Robert Fox",
  designation: "Owner, Beards of Brothers",
  image: "/images/homepage/robert-fox.png",
  message:
    "We were blown away when we saw Mixland. The combination of social, email, knowledge base, mobile, ets.",
};

const milaMcSabbu = {
  name: "Mila McSabbu",
  designation: "Marketing & Office Coordinator",
  image: "/images/homepage/mila-mcsabbu.png",
  message:
    "Division of Labor’s creative ideas were great, and working with their team was truly easy they were very responsive.",
};

const defaultReviews = [
  robertFox,
  milaMcSabbu,
  robertFox,
  robertFox,
  robertFox,
  robertFox,
];

const defaultStory = {
  title: "Glow Stories from",
  subtitle: "Happy Innsaei Users",
  background_video: "/images/homepage/glow-stories.mp4",
  brand_logo: "/logos/innsaei.svg",
  rating: 5,
  quote:
    "Elementum delivered the site with inthe timeline as they requested. Inthe end, the client found a 50% increase in traffic with in",
  avatar: "/images/homepage/akash-basak.png",
  avatar_name: "Akash Basak",
  avatar_designation: "Founder & CEO, BSK Group of Industries",
};

function getReviews(items) {
  const reviews = items.flatMap((item) =>
    [1, 2, 3, 4, 5, 6]
      .map((number) => ({
        name: item["name" + number],
        designation: item["designation" + number],
        image: item["avatar" + number],
        message: item["quote" + number],
      }))
      .filter(({ message }) => message),
  );

  if (reviews.length === 0) return defaultReviews;

  return Array.from(
    { length: Math.max(reviews.length, 6) },
    (_, index) => reviews[index % reviews.length],
  );
}

function VideoTestimonial({ story }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
          video
            .play()
            .then(() => observer.disconnect())
            .catch(() => {});
        }
      },
      {
        threshold: 0.1,
      },
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="@container relative aspect-[1600/695] w-full overflow-hidden rounded-lg bg-[#2A313A] xl:rounded-3xl">
      <video
        ref={videoRef}
        src={story.background_video}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 size-full object-cover"
      />

      <Image
        src={story.brand_logo}
        alt="Innsaei"
        width={154}
        height={54}
        className="absolute top-[6.906%] left-[3%] h-auto w-[9.644%] brightness-0 invert"
      />

      <div className="absolute bottom-[6.906%] left-[3%] flex items-center gap-[1.25cqw] text-white">
        <Image
          src={story.avatar}
          alt=""
          width={80}
          height={80}
          className="size-[5cqw] rounded-[0.625cqw] border-2 border-white object-cover"
        />

        <div className="flex flex-col gap-[0.5cqw] tracking-[-0.02em]">
          <h3
            className={
              libreBaskervilleSemiBold.className +
              " text-[max(1.5625cqw,8px)] leading-[1.3] font-semibold"
            }
          >
            {story.avatar_name}
          </h3>

          <p className="text-[max(1.40625cqw,6px)] leading-[1.5556] font-normal">
            {story.avatar_designation}
          </p>
        </div>
      </div>

      <div
        className="absolute top-[37%] left-[52.0625%] flex w-[42.8125%] flex-col gap-[1.5cqw] md:top-[45.468%] rounded-[1.25cqw] border border-transparent p-[2.4cqw] md:p-[3cqw] text-white backdrop-blur-[25px]"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.1),rgba(0,0,0,0.1)) padding-box, conic-gradient(from 102.21deg at 50% 50%, rgba(249,249,249,0.15) -32.95deg, rgba(64,64,64,0.25) 10.52deg, rgba(64,64,64,0.17) 32.12deg, rgba(255,255,255,0.15) 60.28deg, rgba(255,255,255,0.15) 107.79deg, rgba(64,64,64,0.17) 187.59deg, rgba(249,249,249,0.25) 207.58deg, rgba(255,255,255,0.15) 287.31deg, rgba(249,249,249,0.15) 327.05deg, rgba(64,64,64,0.25) 370.52deg) border-box",
          boxShadow:
            "-13px 43px 18px rgba(0,0,0,0.01), -7px 24px 15px rgba(0,0,0,0.04), -3px 11px 11px rgba(0,0,0,0.07), -1px 3px 6px rgba(0,0,0,0.08)",
        }}
      >
        <div
          role="img"
          aria-label={story.rating + " out of 5 stars"}
          className="flex items-center gap-[0.419cqw] pl-[2.25cqw] text-[1.923cqw] leading-[1.3]"
        >
          {Array.from({ length: story.rating }, (_, index) => (
            <span key={index} aria-hidden="true">
              ⭐
            </span>
          ))}
        </div>

        <blockquote className="relative pl-[2.125cqw]">
          <span
            aria-hidden="true"
            className="absolute -top-[0.5cqw] left-0 text-[4.583cqw] leading-none tracking-[-0.02em]"
          >
            “
          </span>

          <p
            className={
              libreBaskervilleRegular.className +
              " text-[max(2cqw,9.5px)] md:max-xl:text-[1.85cqw] leading-[1.25] font-normal tracking-[-0.02em]"
            }
          >
            {story.quote}
            <span
              aria-hidden="true"
              className="relative top-[0.8cqw] ml-[0.375cqw] inline-block align-middle font-sans text-[6.32cqw] leading-[0]"
            >
              ”
            </span>
          </p>
        </blockquote>
      </div>
    </div>
  );
}

function TestimonialCard({ testimonial }) {
  const { name, designation, image, message } = testimonial;

  return (
    <article className="testimonial-card flex min-h-[165px] w-[240px] shrink-0 cursor-default flex-col justify-between gap-4 rounded-lg border border-[#CFD4DB] bg-[#F0F1F3] p-[18px] text-[#12141D] xl:min-h-[310px] xl:w-[416px] xl:gap-[30px] xl:rounded-[10px] xl:p-[30px]">
      <Image
        src="/icons/quote-blue.svg"
        alt=""
        width={40}
        height={30}
        className="h-[18px] w-6 object-contain xl:h-[30px] xl:w-10"
      />

      <blockquote className="flex-1 text-xs leading-[18px] font-semibold xl:text-lg xl:leading-[30px]">
        “{message}”
      </blockquote>

      <div className="flex items-center gap-3 xl:gap-6">
        {image && (
          <Image
            src={image}
            alt=""
            width={70}
            height={70}
            className="testimonial-avatar size-9 shrink-0 xl:size-[70px] rounded-full object-cover shadow-[0_0_4px_rgba(0,0,0,0.1)]"
          />
        )}

        <div className="flex flex-col gap-0.5">
          <h3 className="text-xs leading-4 font-semibold xl:text-base xl:leading-6">
            {name}
          </h3>

          <p className="text-[10px] leading-4 font-normal opacity-70 xl:text-sm xl:leading-6">
            {designation}
          </p>
        </div>
      </div>
    </article>
  );
}

function TestimonialList({ testimonials }) {
  return (
    <div className="relative mx-auto -my-8 w-full max-w-[1920px]">
      <div
        role="region"
        aria-label="Customer testimonials"
        tabIndex={0}
        className="testimonial-marquee overflow-hidden px-5 py-8 xl:px-[160px]"
      >
        <div className="testimonial-marquee-track flex w-max">
          {[false, true].map((isCopy) => (
            <div
              key={String(isCopy)}
              aria-hidden={isCopy}
              className="flex shrink-0 gap-3 pr-3 xl:gap-6 xl:pr-6"
            >
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[8.333%] bg-linear-to-r from-white from-75% to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[8.333%] bg-linear-to-l from-white from-75% to-transparent"
      />
    </div>
  );
}

export default function GlowStories({ data, items }) {
  const story = withDefaults(data, defaultStory);

  return (
    <section className="overflow-hidden bg-white py-8 xl:py-[min(4.583vw,88px)]">
      <div className="site-container @container">
        <div className="flex flex-col items-center gap-6 xl:gap-[3.5cqw]">
          <SectionHeading
            relaxed
            title={story.title}
            accent={story.subtitle}
            className="text-center"
          />

          <div className="w-full md:max-xl:w-[65%]">
            <VideoTestimonial story={story} />
          </div>
        </div>
      </div>

      <div className="mt-6 xl:mt-[min(4.167vw,80px)]">
        <TestimonialList testimonials={getReviews(items)} />
      </div>
    </section>
  );
}
