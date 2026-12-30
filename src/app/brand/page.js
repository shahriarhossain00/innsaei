import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BrandStoryHero from "@/components/brand-story/BrandStoryHero";
import BrandStoryStatsSection from "@/components/brand-story/BrandStoryStatsSection";
import BrandStoryAboutSection from "@/components/brand-story/BrandStoryAboutSection";
import BrandStoryGallerySection from "@/components/brand-story/BrandStoryGallerySection";
import BrandStoryNetworksSection from "@/components/brand-story/BrandStoryNetworksSection";
import { getNetworks, getNetworksHeading } from "@/services/api";

export default async function BrandStoryPage() {
  const [networksHeading, networks] = await Promise.all([
    getNetworksHeading(),
    getNetworks(),
  ]);
  return (
    <>
      <main className="relative flex-1 bg-[#FBFFF6]">
        <Navbar variant="brand-story" />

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

        <BrandStoryHero />
        <BrandStoryStatsSection />
        <BrandStoryAboutSection />
        <BrandStoryGallerySection />
        <BrandStoryNetworksSection data={networksHeading} items={networks} />

        <div
          aria-hidden="true"
          className="hidden h-[130px] w-full bg-[#FBFFF6] xl:block"
        />
      </main>

      <Footer />
    </>
  );
}
