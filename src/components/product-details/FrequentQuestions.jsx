"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { libreBaskervilleMedium } from "@/app/fonts";
import SectionHeading from "@/components/ui/SectionHeading";

const categories = ["General", "Product & Features", "Ingredients"];

const question = {
  title: "What is Webflow and why is it the best website builder?",
  answer:
    "Webflow is a powerful visual development platform that allows designers to build fully responsive websites without writing a single line of code. It combines the flexibility of code with the simplicity of a visual editor, empowering creators to bring their ideas to life faster and more efficiently than ever before.",
};

const questions = Array.from({ length: 6 }, (_, id) => ({ id, ...question }));

function QuestionItem({ title, answer, isOpen, onToggle }) {
  return (
    <li
      className={`rounded-[0.75cqw] bg-white transition-shadow duration-300 ${
        isOpen ? "shadow-[0_12px_32px_rgba(0,0,0,0.08)]" : ""
      }`}
    >
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={onToggle}
          className={`${libreBaskervilleMedium.className} flex h-[5.25cqw] w-full items-center justify-between px-[2cqw] text-left text-[1.25cqw] tracking-[-0.02em] text-[#14153D]`}
        >
          {title}

          <span
            aria-hidden="true"
            className={`relative size-[2cqw] rounded-full transition-colors duration-300 before:absolute before:inset-[48%_28%] before:bg-white after:absolute after:inset-[28%_48%] after:bg-white after:transition-transform after:duration-300 ${
              isOpen ? "bg-[#CFD4DB] after:scale-y-0" : "bg-[#14153D]"
            }`}
          />
        </button>
      </h3>

      <div className="accordion" data-open={isOpen}>
        <div>
          <div className="flex items-start justify-between gap-[2cqw] px-[2cqw] pb-[2.5cqw]">
            <p className="text-[1.125cqw] leading-[1.5556] tracking-[-0.02em] text-[#475263]">
              {answer}
            </p>

            <Image
              src="/images/product-details/faq-video.jpg"
              alt="Skincare routine video preview"
              width={300}
              height={150}
              className="h-auto w-[18.75cqw] shrink-0"
            />
          </div>
        </div>
      </div>
    </li>
  );
}

export default function FrequentQuestions({ contactHref = "/contact" }) {
  const [category, setCategory] = useState(categories[0]);
  const [openId, setOpenId] = useState(0);

  function selectCategory(name) {
    setCategory(name);
    setOpenId(0);
  }

  return (
    <section className="hidden bg-white xl:block">
      <div className="site-container @container">
        <div className="flex flex-col gap-[3.4cqw] py-[8cqw]">
          <SectionHeading title="Got any Question" accent="We’ve got answers" />

          <div data-reveal className="flex justify-between">
            <div className="flex w-[29.5cqw] flex-col justify-between">
              <div className="flex flex-col gap-[1.5cqw] rounded-[0.75cqw] bg-white p-[1.25cqw] shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
                {categories.map((name) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={name === category}
                    onClick={() => selectCategory(name)}
                    className={`h-[3.5cqw] rounded-[0.375cqw] text-[1.25cqw] tracking-[-0.02em] ${
                      name === category
                        ? "bg-[#F0F1F3] font-medium text-[#1A1A1A]"
                        : "text-[#475263] hover:bg-[#F0F1F3]/60"
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>

              <div className="flex flex-col items-start gap-[0.5cqw] rounded-[1cqw] border border-[#E2E8F0] p-[1.25cqw]">
                <h3
                  className={`${libreBaskervilleMedium.className} text-[1.5cqw] leading-[1.3] tracking-[-0.02em] text-[#2A313A]`}
                >
                  Still Confused?
                </h3>

                <p className="text-[1.125cqw] leading-[1.4] tracking-[-0.02em] text-[#64748B]">
                  Answers to common questions about our process, services, and
                  how we work.
                </p>

                <Link
                  href={contactHref}
                  className="text-link mt-[0.75cqw] text-[1.25cqw] tracking-[-0.02em] text-[#00A14B] underline underline-offset-4"
                >
                  Contact Us &gt;
                </Link>
              </div>
            </div>

            <ul className="flex w-[65cqw] flex-col gap-[1cqw] rounded-[1cqw] border border-[#CFD4DB] bg-[#F0F1F3] p-[1.5cqw]">
              {questions.map(({ id, title, answer }) => (
                <QuestionItem
                  key={id}
                  title={title}
                  answer={answer}
                  isOpen={id === openId}
                  onToggle={() => setOpenId(id === openId ? null : id)}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
