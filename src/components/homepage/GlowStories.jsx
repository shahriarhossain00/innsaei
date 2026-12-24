"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  libreBaskerville,
  libreBaskervilleRegular,
  libreBaskervilleSemiBold,
} from "@/app/fonts";

const testimonials = [
  {
    id: 1,
    name: "Robert Fox",
    designation: "Owner, Beards of Brothers",
    image: "/images/homepage/robert-fox.png",
    message:
      "We were blown away when we saw Mixland. The combination of social, email, knowledge base, mobile, ets.",
  },
  {
    id: 2,
    name: "Mila McSabbu",
    designation: "Marketing & Office Coordinator",
    image: "/images/homepage/mila-mcsabbu.png",
    message:
      "Division of Labor’s creative ideas were great, and working with their team was truly easy they were very responsive.",
  },
  {
    id: 3,
    name: "Robert Fox",
    designation: "Owner, Beards of Brothers",
    image: "/images/homepage/robert-fox.png",
    message:
      "We were blown away when we saw Mixland. The combination of social, email, knowledge base, mobile, ets.",
  },
  {
    id: 4,
    name: "Robert Fox",
    designation: "Owner, Beards of Brothers",
    image: "/images/homepage/robert-fox.png",
    message:
      "We were blown away when we saw Mixland. The combination of social, email, knowledge base, mobile, ets.",
  },
  {
    id: 5,
    name: "Robert Fox",
    designation: "Owner, Beards of Brothers",
    image: "/images/homepage/robert-fox.png",
    message:
      "We were blown away when we saw Mixland. The combination of social, email, knowledge base, mobile, ets.",
  },
  {
    id: 6,
    name: "Robert Fox",
    designation: "Owner, Beards of Brothers",
    image: "/images/homepage/robert-fox.png",
    message:
      "We were blown away when we saw Mixland. The combination of social, email, knowledge base, mobile, ets.",
  },
];

function VideoTestimonial() {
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
    <div className="@container relative aspect-[1600/695] w-full overflow-hidden rounded-3xl bg-[#2A313A]">
      <video
        ref={videoRef}
        src="/images/homepage/glow-stories.mp4"
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 size-full object-cover"
      />

      <Image
        src="/logos/innsaei.svg"
        alt="Innsaei"
        width={154}
        height={54}
        className="absolute top-[6.906%] left-[3%] h-auto w-[9.644%] brightness-0 invert"
      />

      <div className="absolute bottom-[6.906%] left-[3%] flex items-center gap-[1.25cqw] text-white">
        <Image
          src="/images/homepage/akash-basak.png"
          alt="Akash Basak"
          width={80}
          height={80}
          className="size-[5cqw] rounded-[0.625cqw] border-2 border-white object-cover"
        />

        <div className="flex flex-col gap-[0.5cqw] tracking-[-0.02em]">
          <h3
            className={`${libreBaskervilleSemiBold.className} text-[1.5625cqw] leading-[1.3] font-semibold`}
          >
            Akash Basak
          </h3>

          <p className="text-[1.40625cqw] leading-[1.5556] font-normal">
            Founder & CEO, BSK Group of Industries
          </p>
        </div>
      </div>

      <div
        className="absolute top-[45.468%] left-[52.0625%] flex w-[42.8125%] flex-col gap-[1.5cqw] rounded-[1.25cqw] border border-transparent p-[3cqw] text-white backdrop-blur-[25px]"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.1),rgba(0,0,0,0.1)) padding-box, conic-gradient(from 102.21deg at 50% 50%, rgba(249,249,249,0.15) -32.95deg, rgba(64,64,64,0.25) 10.52deg, rgba(64,64,64,0.17) 32.12deg, rgba(255,255,255,0.15) 60.28deg, rgba(255,255,255,0.15) 107.79deg, rgba(64,64,64,0.17) 187.59deg, rgba(249,249,249,0.25) 207.58deg, rgba(255,255,255,0.15) 287.31deg, rgba(249,249,249,0.15) 327.05deg, rgba(64,64,64,0.25) 370.52deg) border-box",
          boxShadow:
            "-13px 43px 18px rgba(0,0,0,0.01), -7px 24px 15px rgba(0,0,0,0.04), -3px 11px 11px rgba(0,0,0,0.07), -1px 3px 6px rgba(0,0,0,0.08)",
        }}
      >
        <div
          role="img"
          aria-label="5 out of 5 stars"
          className="flex items-center gap-[0.419cqw] pl-[2.25cqw] text-[1.923cqw] leading-[1.3]"
        >
          {Array.from({ length: 5 }, (_, index) => (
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
            className={`${libreBaskervilleRegular.className} text-[2cqw] leading-[1.25] font-normal tracking-[-0.02em]`}
          >
            Elementum delivered the site with inthe timeline as they requested.
            Inthe end, the client found a 50% increase in traffic with in
            <span
              aria-hidden="true"
              className="ml-[0.375cqw] inline-block align-middle font-sans text-[6.32cqw] leading-[0]"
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
    <article className="testimonial-card flex min-h-[310px] w-[min(416px,85vw)] shrink-0 cursor-default flex-col justify-between gap-[30px] rounded-[10px] border border-[#CFD4DB] bg-[#F0F1F3] p-[30px] text-[#12141D]">
      <Image
        src="/icons/quote-blue.svg"
        alt=""
        width={40}
        height={30}
        className="h-[30px] w-10 object-contain"
      />

      <blockquote className="flex-1 text-lg leading-[30px] font-semibold">
        “{message}”
      </blockquote>

      <div className="flex items-center gap-6">
        <Image
          src={image}
          alt=""
          width={70}
          height={70}
          className="testimonial-avatar size-[70px] shrink-0 rounded-full object-cover shadow-[0_0_4px_rgba(0,0,0,0.1)]"
        />

        <div className="flex flex-col gap-0.5">
          <h3 className="text-base leading-6 font-semibold">{name}</h3>

          <p className="text-sm leading-6 font-normal opacity-70">
            {designation}
          </p>
        </div>
      </div>
    </article>
  );
}

function TestimonialList() {
  return (
    <div className="relative mx-auto -my-8 w-full max-w-[1920px]">
      <div
        role="region"
        aria-label="Customer testimonials"
        tabIndex={0}
        className="testimonial-marquee overflow-hidden px-5 py-8 lg:px-[160px]"
      >
        <div className="testimonial-marquee-track flex w-max">
          {/* Original cards */}
          <div className="flex shrink-0 gap-6 pr-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

          {/* Duplicate cards for seamless looping */}
          <div aria-hidden="true" className="flex shrink-0 gap-6 pr-6">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={`duplicate-${testimonial.id}`}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Left fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[8.333%]"
        style={{
          background:
            "linear-gradient(to right, #FFFFFF 0%, #FFFFFF 75%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* Right fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[8.333%]"
        style={{
          background:
            "linear-gradient(to left, #FFFFFF 0%, #FFFFFF 75%, rgba(255,255,255,0) 100%)",
        }}
      />
    </div>
  );
}

export default function GlowStories() {
  return (
    <section className="overflow-hidden bg-white py-16 lg:py-[min(4.583vw,88px)]">
      <div className="site-container @container">
        <div className="flex flex-col items-center gap-10 lg:gap-[3.5cqw]">
          <h2 className="text-center text-[#14153D]">
            <span className="block text-3xl leading-[1.3333] font-semibold tracking-[-0.02em] md:text-5xl lg:text-[3.75cqw]">
              Glow Stories from
            </span>

            <span
              className={`${libreBaskerville.className} block text-[36px] leading-[1.4444] font-normal md:text-[54px] lg:text-[4.5cqw]`}
            >
              Happy Innsaei Users
            </span>
          </h2>

          <VideoTestimonial />
        </div>
      </div>

      <div className="mt-12 lg:mt-[min(4.167vw,80px)]">
        <TestimonialList />
      </div>
    </section>
  );
}
