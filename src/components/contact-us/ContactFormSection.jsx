"use client";

import Image from "next/image";
import { useState } from "react";
import {
  libreBaskervilleMediumItalic,
  libreBaskervilleSemiBoldItalic,
} from "@/app/fonts";

const socialLinks = [
  {
    name: "Instagram",
    icon: "/images/contact-us/contact-instagram.svg",
    href: "https://www.instagram.com/",
  },
  {
    name: "Facebook",
    icon: "/images/contact-us/contact-facebook.svg",
    href: "https://www.facebook.com/",
  },
  {
    name: "LinkedIn",
    icon: "/images/contact-us/contact-linkedin.svg",
    href: "https://www.linkedin.com/",
  },
];

const formFields = [
  {
    name: "name",
    type: "text",
    placeholder: "Your name",
    icon: "/images/contact-us/contact-user.svg",
    autoComplete: "name",
  },
  {
    name: "phone",
    type: "tel",
    placeholder: "Contact number",
    icon: "/images/contact-us/contact-phone.svg",
    autoComplete: "tel",
  },
  {
    name: "email",
    type: "email",
    placeholder: "Email address",
    icon: "/images/contact-us/contact-mail.svg",
    autoComplete: "email",
  },
];

function SocialLinks() {
  return (
    <div className="flex items-center gap-4">
      {socialLinks.map(({ name, icon, href }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#475263]"
        >
          <Image
            src={icon}
            alt=""
            width={24}
            height={24}
            className="size-6 object-contain"
          />
        </a>
      ))}
    </div>
  );
}

function ContactInformation() {
  return (
    <div className="flex w-full flex-col items-start justify-between gap-16 xl:min-h-[710px] xl:w-[49.2143%] xl:gap-5">
      <div className="flex w-full flex-col items-start gap-8">
        <h2 className="w-full text-[36px] font-medium leading-[1.3] tracking-[-0.02em] text-[#14153D] xl:text-[4cqw]">
          <span className="block">We are always ready to</span>

          <span
            className={`${libreBaskervilleSemiBoldItalic.className} block font-semibold italic`}
          >
            answer your questions
          </span>
        </h2>

        <p className="w-full text-[18px] font-normal leading-7 tracking-[-0.02em] text-[#475263]">
          Innsaei was born from a simple belief that everyone deserves skincare
          that is honest, effective, and kind to the earth.
        </p>
      </div>

      <div
        data-no-animation
        className="relative z-10 flex w-full flex-col items-start gap-10"
      >
        <div className="flex w-full max-w-[403px] flex-col items-start gap-3">
          <h3
            className={`${libreBaskervilleMediumItalic.className} text-[20px] font-medium italic leading-[1.3] tracking-[-0.02em] text-[#5B6A7E]`}
          >
            Location
          </h3>

          <address className="text-[18px] font-medium not-italic leading-7 tracking-[-0.02em] text-[#2A313A]">
            Chardike Limited, Floor 11 (Lift 10), 163-164, Sonargaon Road,
            Hatirpool, Dhaka 1205
          </address>
        </div>

        <div className="flex w-full flex-wrap items-center gap-8 xl:flex-nowrap xl:gap-[4.357cqw]">
          <div className="flex flex-col items-start gap-3 xl:w-[49.64%]">
            <h3
              className={`${libreBaskervilleMediumItalic.className} text-[20px] font-medium italic leading-[1.3] tracking-[-0.02em] text-[#5B6A7E]`}
            >
              Email Us
            </h3>

            <a
              href="mailto:info@chardike.com"
              className="text-link inline-block text-[18px] font-medium leading-7 tracking-[-0.02em] text-[#2A313A]"
            >
              info@chardike.com
            </a>
          </div>

          <div className="flex flex-col items-start gap-3">
            <h3
              className={`${libreBaskervilleMediumItalic.className} text-[20px] font-medium italic leading-[1.3] tracking-[-0.02em] text-[#5B6A7E]`}
            >
              Follow us on
            </h3>

            <SocialLinks />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactForm() {
  const [formNotice, setFormNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name").trim();
    const phone = formData.get("phone").trim();
    const message = formData.get("message").trim();

    if (!name || !message) {
      setFormNotice("Please enter your name and message.");
      return;
    }

    if (!/^\+?[\d\s()-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7) {
      setFormNotice("Please enter a valid contact number.");
      return;
    }

    setFormNotice(
      "Online submission is not available yet. Please email info@chardike.com.",
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => setFormNotice("")}
      className="flex w-full flex-col items-start gap-12 rounded-2xl border border-transparent p-8 backdrop-blur-[25px] xl:w-[45.3571%]"
      style={{
        background: `
          linear-gradient(#FFFFFF, #FFFFFF) padding-box,
          conic-gradient(
            from 102.21deg at 50% 50%,
            rgba(249, 249, 249, 0.15) -32.95deg,
            rgba(64, 64, 64, 0.25) 10.52deg,
            rgba(64, 64, 64, 0.17) 32.12deg,
            rgba(255, 255, 255, 0.15) 60.28deg,
            rgba(255, 255, 255, 0.15) 107.79deg,
            rgba(64, 64, 64, 0.17) 187.59deg,
            rgba(249, 249, 249, 0.25) 207.58deg,
            rgba(255, 255, 255, 0.15) 287.31deg,
            rgba(249, 249, 249, 0.15) 327.05deg,
            rgba(64, 64, 64, 0.25) 370.52deg
          ) border-box
        `,
        boxShadow: `
          0px 488px 137px rgba(133, 133, 133, 0),
          0px 312px 125px rgba(133, 133, 133, 0.01),
          0px 176px 105px rgba(133, 133, 133, 0.05),
          0px 78px 78px rgba(133, 133, 133, 0.09),
          0px 20px 43px rgba(133, 133, 133, 0.1)
        `,
      }}
    >
      <div className="flex w-full flex-col items-start gap-3">
        <h2 className="text-[32px] font-medium leading-[1.3] tracking-[-0.02em] text-[#2A313A]">
          Tell us more what you need
        </h2>

        <p className="text-[16px] font-normal leading-[26px] tracking-[-0.02em] text-[#5B6A7E]">
          Innsaei is a Bangladeshi skincare brand committed to making skincare
          simple, effective, and accessible
        </p>
      </div>

      <div className="flex w-full flex-col gap-6">
        {formFields.map((field) => (
          <label
            key={field.name}
            className="flex h-14 w-full cursor-text items-center gap-3 rounded-lg border border-[#97A2B1] bg-[#F9F9F9] px-6 py-2.5 transition-colors duration-300 focus-within:border-[#009344] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#009344]/10"
          >
            <Image
              src={field.icon}
              alt=""
              width={24}
              height={24}
              className="size-6 shrink-0 object-contain"
            />

            <input
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              aria-label={field.placeholder}
              autoComplete={field.autoComplete}
              required
              className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-normal leading-[26px] tracking-[-0.02em] text-[#2A313A] outline-none placeholder:text-[#64748B]"
            />
          </label>
        ))}

        <textarea
          name="message"
          placeholder="Write your message"
          aria-label="Write your message"
          required
          className="h-[140px] w-full resize-none rounded-lg border border-[#97A2B1] bg-[#F9F9F9] px-6 py-4 text-[16px] font-normal leading-[26px] tracking-[-0.02em] text-[#2A313A] outline-none transition-colors duration-300 placeholder:text-[#64748B] focus:border-[#009344] focus:bg-white focus:ring-2 focus:ring-[#009344]/10"
        />
      </div>

      <div className="flex w-full flex-col gap-3">
        <button
          type="submit"
          className="primary-button flex h-14 w-full items-center justify-center gap-3 py-2.5 pr-3 pl-6 text-[18px] font-medium leading-7 tracking-[-0.02em] text-white shadow-[0_4px_4px_rgba(0,114,53,0.2)]"
        >
          <span
            style={{
              textShadow: "0px 2px 4px rgba(0, 114, 53, 0.5)",
            }}
          >
            Submit
          </span>

          <Image
            src="/icons/arrow-right.svg"
            alt=""
            width={24}
            height={24}
            className="size-6 shrink-0"
          />
        </button>

        {formNotice && (
          <p role="status" className="text-sm leading-5 text-[#475263]">
            {formNotice}
          </p>
        )}
      </div>
    </form>
  );
}

export default function ContactFormSection() {
  return (
    <section
      id="contact-form"
      className="relative isolate w-full scroll-mt-8 pt-16 xl:pt-[79px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_95%_45%,rgba(218,248,224,0.55),transparent_45%),radial-gradient(ellipse_at_0%_100%,rgba(215,245,244,0.55),transparent_38%)]"
      />

      <div className="site-container">
        <div className="@container mx-auto w-full max-w-[1400px]">
          <div className="flex w-full flex-col items-start justify-between gap-12 xl:flex-row xl:items-end xl:gap-5">
            <ContactInformation />

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
