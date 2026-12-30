"use client";

import Image from "next/image";
import { useState } from "react";
import { submitContactMessage } from "@/app/contact/actions";
import {
  libreBaskervilleMediumItalic,
  libreBaskervilleSemiBoldItalic,
} from "@/app/fonts";
import { socialUrls } from "@/data/socialLinks";
import { withDefaults } from "@/services/api";

const defaultContent = {
  info_title: "We are always ready to",
  info_subtitle: "answer your questions",
  info_description:
    "Innsaei was born from a simple belief that everyone deserves skincare that is honest, effective, and kind to the earth.",
  location_label: "Location",
  location_address:
    "Chardike Limited, Floor 11 (Lift 10), 163-164, Sonargaon Road, Hatirpool, Dhaka 1205",
  email_label: "Email Us",
  email_address: "info@chardike.com",
  instagram_url: socialUrls.Instagram,
  facebook_url: socialUrls.Facebook,
  linkedin_url: socialUrls.LinkedIn,
  form_title: "Tell us more what you need",
  form_description:
    "Innsaei is a Bangladeshi skincare brand committed to making skincare simple, effective, and accessible",
};

const socialLinks = [
  {
    name: "Instagram",
    icon: "/images/contact-us/contact-instagram.svg",
    field: "instagram_url",
  },
  {
    name: "Facebook",
    icon: "/images/contact-us/contact-facebook.svg",
    field: "facebook_url",
  },
  {
    name: "LinkedIn",
    icon: "/images/contact-us/contact-linkedin.svg",
    field: "linkedin_url",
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

function SocialLinks({ content }) {
  return (
    <div className="flex items-center gap-1.5 md:gap-2 xl:gap-4">
      {socialLinks.map(({ name, icon, field }) => (
        <a
          key={name}
          href={content[field]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className="brand-logo flex size-6 shrink-0 items-center justify-center rounded-full border border-[#475263] md:size-8 xl:size-12"
        >
          <Image
            src={icon}
            alt=""
            width={24}
            height={24}
            className="size-3 object-contain md:size-4 xl:size-6"
          />
        </a>
      ))}
    </div>
  );
}

function ContactInformation({ content }) {
  return (
    <div className="flex w-full min-w-0 flex-col items-start justify-between gap-6 md:flex-1 md:gap-5 xl:min-h-[710px] xl:w-[49.2143%] xl:flex-none">
      <div
        data-reveal
        className="flex w-full flex-col items-start gap-2 md:gap-4 xl:gap-8"
      >
        <h2 className="w-full text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[#14153D] md:text-[32px] lg:text-[40px] xl:text-[4cqw]">
          <span className="xl:block">{content.info_title}</span>{" "}
          <span
            className={`${libreBaskervilleSemiBoldItalic.className} font-semibold italic xl:block`}
          >
            {content.info_subtitle}
          </span>
        </h2>

        <p className="w-full text-[14px] font-normal leading-5 tracking-[-0.02em] text-[#475263] md:text-[16px] md:leading-[26px] xl:text-[18px] xl:leading-7">
          {content.info_description}
        </p>
      </div>

      <div
        data-reveal
        className="relative z-10 flex w-full flex-col items-start gap-4 md:gap-6 xl:gap-10"
      >
        <div className="flex w-full flex-col items-start gap-2 md:max-w-[312px] xl:max-w-[403px] xl:gap-3">
          <h3
            className={`${libreBaskervilleMediumItalic.className} text-[16px] font-medium italic leading-[1.3] tracking-[-0.02em] text-[#5B6A7E] md:text-[18px] xl:text-[20px]`}
          >
            {content.location_label}
          </h3>

          <address className="text-[14px] font-medium not-italic leading-5 tracking-[-0.02em] text-[#2A313A] md:text-[16px] md:leading-[26px] xl:text-[18px] xl:leading-7">
            {content.location_address}
          </address>
        </div>

        <div className="flex w-full flex-wrap items-end justify-between gap-5 xl:flex-nowrap xl:items-center xl:justify-start xl:gap-[4.357cqw]">
          <div className="flex flex-col items-start gap-2 xl:w-[49.64%] xl:gap-3">
            <h3
              className={`${libreBaskervilleMediumItalic.className} text-[16px] font-medium italic leading-[1.3] tracking-[-0.02em] text-[#5B6A7E] md:text-[18px] xl:text-[20px]`}
            >
              {content.email_label}
            </h3>

            <a
              href={"mailto:" + content.email_address}
              className="text-link inline-block text-[14px] font-medium leading-5 tracking-[-0.02em] text-[#2A313A] md:text-[16px] md:leading-[26px] xl:text-[18px] xl:leading-7"
            >
              {content.email_address}
            </a>
          </div>

          <div className="flex flex-col items-start gap-1 md:gap-2 xl:gap-3">
            <h3
              className={`${libreBaskervilleMediumItalic.className} text-[16px] font-medium italic leading-[1.3] tracking-[-0.02em] text-[#5B6A7E] md:text-[18px] xl:text-[20px]`}
            >
              Follow us on
            </h3>

            <SocialLinks content={content} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactForm({ content }) {
  const [formNotice, setFormNotice] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name").trim();
    const phone = formData.get("phone").trim();
    const email = formData.get("email").trim();
    const message = formData.get("message").trim();

    if (!name || !message) {
      setFormNotice("Please enter your name and message.");
      return;
    }

    if (
      !/^\+?[\d\s()-]+$/.test(phone) ||
      phone.replace(/\D/g, "").length < 11
    ) {
      setFormNotice("Please enter a valid contact number.");
      return;
    }

    setIsSending(true);

    const isSent = await submitContactMessage({
      name,
      contact_number: phone,
      email,
      message,
    }).catch(() => false);

    setIsSending(false);

    if (!isSent) {
      setFormNotice(
        "Your message could not be sent. Please try again or email " +
          content.email_address +
          ".",
      );
      return;
    }

    form.reset();
    setFormNotice("Thank you! Your message has been sent.");
  }
  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => setFormNotice("")}
      className="flex w-full min-w-0 flex-col items-start gap-6 rounded-2xl border border-transparent p-3 backdrop-blur-[25px] md:w-[48.6111%] md:shrink-0 md:gap-8 md:p-4 xl:w-[45.3571%] xl:gap-12 xl:p-8"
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
      <div
        data-reveal
        className="flex w-full flex-col items-start gap-1 md:gap-2 xl:gap-3"
      >
        <h2 className="text-[16px] font-medium leading-[1.3] tracking-[-0.02em] text-[#2A313A] md:text-[24px] xl:text-[32px]">
          {content.form_title}
        </h2>

        <p className="text-[12px] font-normal leading-5 tracking-[-0.02em] text-[#5B6A7E] md:text-[14px] xl:text-[16px] xl:leading-[26px]">
          {content.form_description}
        </p>
      </div>

      <div className="flex w-full flex-col gap-5 xl:gap-6">
        {formFields.map((field) => (
          <label
            key={field.name}
            data-reveal
            className="flex h-10 w-full cursor-text items-center gap-3 rounded-lg border border-[#97A2B1] bg-[#F9F9F9] px-4 transition-colors duration-300 focus-within:border-[#009344] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#009344]/10 md:h-12 xl:h-14 xl:px-6"
          >
            <Image
              src={field.icon}
              alt=""
              width={24}
              height={24}
              className="size-5 shrink-0 object-contain xl:size-6"
            />

            <input
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              aria-label={field.placeholder}
              autoComplete={field.autoComplete}
              required
              className="h-full min-w-0 flex-1 bg-transparent text-[14px] font-normal leading-5 tracking-[-0.02em] text-[#2A313A] outline-none placeholder:text-[#64748B] xl:text-[16px] xl:leading-[26px]"
            />
          </label>
        ))}

        <textarea
          data-reveal
          name="message"
          placeholder="Write your message"
          aria-label="Write your message"
          required
          className="h-[86px] w-full resize-none rounded-lg border border-[#97A2B1] bg-[#F9F9F9] px-4 py-3 text-[14px] font-normal leading-5 tracking-[-0.02em] text-[#2A313A] outline-none transition-colors duration-300 placeholder:text-[#64748B] focus:border-[#009344] focus:bg-white focus:ring-2 focus:ring-[#009344]/10 md:h-[103px] xl:h-[140px] xl:px-6 xl:py-4 xl:text-[16px] xl:leading-[26px]"
        />
      </div>

      <div className="flex w-full flex-col gap-3">
        <button
          type="submit"
          disabled={isSending}
          className="primary-button flex h-11 w-full items-center justify-center gap-2 py-2.5 pr-3 pl-6 text-[14px] font-medium leading-5 tracking-[-0.02em] text-white shadow-[0_4px_4px_rgba(0,114,53,0.2)] xl:h-14 xl:gap-3 xl:text-[18px] xl:leading-7"
        >
          <span
            style={{
              textShadow: "0px 2px 4px rgba(0, 114, 53, 0.5)",
            }}
          >
            {isSending ? "Sending..." : "Submit"}
          </span>

          <Image
            src="/icons/arrow-right.svg"
            alt=""
            width={24}
            height={24}
            className="size-5 shrink-0 xl:size-6"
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

export default function ContactFormSection({ data }) {
  const content = withDefaults(data, defaultContent);
  return (
    <section
      id="contact-form"
      className="relative isolate w-full scroll-mt-8 pt-6 md:pt-12 xl:pt-[79px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_95%_45%,rgba(218,248,224,0.55),transparent_45%),radial-gradient(ellipse_at_0%_100%,rgba(215,245,244,0.55),transparent_38%)]"
      />

      <div className="site-container">
        <div className="@container mx-auto w-full max-w-[1400px]">
          <div className="flex w-full flex-col items-stretch justify-between gap-8 md:flex-row md:gap-12 xl:items-end xl:gap-5">
            <ContactInformation content={content} />

            <ContactForm content={content} />
          </div>
        </div>
      </div>
    </section>
  );
}
