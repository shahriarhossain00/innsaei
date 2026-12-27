import Navbar from "@/components/layout/Navbar";
import BrandStoryHero from "@/components/brand-story/BrandStoryHero";

export default function BrandStoryPage() {
  return (
    <>
      <Navbar variant="brand-story" />

      <main className="relative flex-1">
        <BrandStoryHero />
      </main>
    </>
  );
}
