import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactHeroSection from "@/components/contact-us/ContactHeroSection";
import ContactFormSection from "@/components/contact-us/ContactFormSection";
import ContactMapSection from "@/components/contact-us/ContactMapSection";
import FrequentQuestions from "@/components/product/productDetails/FrequentQuestions";

export default function ContactUsPage() {
  return (
    <>
      <main className="contact-page relative flex-1 bg-[#FBFFF6]">
        <Navbar variant="contact" />

        <div
          aria-hidden="true"
          className="pointer-events-none relative z-20 -mb-[92px] hidden h-[92px] w-full xl:block"
        >
          <div
            className="h-full w-full"
            style={{
              filter: "blur(93.5px)",
              backgroundColor: "rgba(0, 0, 0, 0.15)",
            }}
          />
        </div>

        <ContactHeroSection />
        <ContactFormSection />
        <ContactMapSection />
        <FrequentQuestions contactHref="#contact-form" />

        <div
          aria-hidden="true"
          className="hidden h-[63px] w-full bg-[#FBFFF6] xl:block"
        />
      </main>

      <Footer />
    </>
  );
}
