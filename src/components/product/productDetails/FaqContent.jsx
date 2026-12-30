"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { libreBaskervilleMedium } from "@/app/fonts";
import SectionHeading from "@/components/ui/SectionHeading";

function QuestionItem({ question, answer, isOpen, onToggle }) {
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
          {question}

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

export default function FaqContent({
  heading,
  categories,
  questions,
  contactHref = "/contact",
}) {
  const [category, setCategory] = useState(categories[0]);
  const [openIndex, setOpenIndex] = useState(0);
  const visibleQuestions = questions.filter(
    ({ faq_option }) =>
      !category.id || !faq_option || faq_option === category.id,
  );

  function selectCategory(option) {
    setCategory(option);
    setOpenIndex(0);
  }

  return (
    <section className="hidden bg-white xl:block">
      <div className="site-container @container">
        <div className="flex flex-col gap-[3.4cqw] py-[8cqw]">
          <SectionHeading title={heading.heading1} accent={heading.heading2} />

          <div data-reveal className="flex justify-between">
            <div className="flex w-[29.5cqw] flex-col justify-between">
              <div className="flex flex-col gap-[1.5cqw] rounded-[0.75cqw] bg-white p-[1.25cqw] shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
                {categories.map((option) => (
                  <button
                    key={option.title}
                    type="button"
                    aria-pressed={option === category}
                    onClick={() => selectCategory(option)}
                    className={`h-[3.5cqw] rounded-[0.375cqw] text-[1.25cqw] tracking-[-0.02em] ${
                      option === category
                        ? "bg-[#F0F1F3] font-medium text-[#1A1A1A]"
                        : "text-[#475263] hover:bg-[#F0F1F3]/60"
                    }`}
                  >
                    {option.title}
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
              {visibleQuestions.map(({ id, question, answer }, index) => (
                <QuestionItem
                  key={id}
                  question={question}
                  answer={answer}
                  isOpen={index === openIndex}
                  onToggle={() =>
                    setOpenIndex(index === openIndex ? null : index)
                  }
                />
              ))}

              {visibleQuestions.length === 0 && (
                <li className="px-[2cqw] py-[1.5cqw] text-[1.125cqw] tracking-[-0.02em] text-[#475263]">
                  No questions in this category yet.
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
