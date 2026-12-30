import {
  getFaqHeading,
  getFaqOptions,
  getFaqs,
  withDefaults,
} from "@/services/api";
import FaqContent from "./FaqContent";

const defaultHeading = {
  heading1: "Got any Question",
  heading2: "We’ve got answers",
};

const defaultCategories = [
  { title: "General" },
  { title: "Product & Features" },
  { title: "Ingredients" },
];

const defaultQuestions = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  question: "What is Webflow and why is it the best website builder?",
  answer:
    "Webflow is a powerful visual development platform that allows designers to build fully responsive websites without writing a single line of code. It combines the flexibility of code with the simplicity of a visual editor, empowering creators to bring their ideas to life faster and more efficiently than ever before.",
}));

export default async function FrequentQuestions({ productId, contactHref }) {
  const [heading, options, faqs] = await Promise.all([
    getFaqHeading(),
    getFaqOptions(),
    getFaqs(productId),
  ]);

  return (
    <FaqContent
      heading={withDefaults(heading, defaultHeading)}
      categories={options.length > 0 ? options : defaultCategories}
      questions={faqs.length > 0 ? faqs : defaultQuestions}
      contactHref={contactHref}
    />
  );
}
