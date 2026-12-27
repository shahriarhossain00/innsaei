import Navbar from "@/components/layout/Navbar";
import BrandStoryHero from "@/components/brand-story/BrandStoryHero";

export default function BrandStoryPage() {
  return (
    <main className="relative flex-1">
      <Navbar variant="brand-story" />

      <div
        aria-hidden="true"
        className="pointer-events-none relative z-20 -mb-[92px] h-[92px] w-full"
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
    </main>
  );
}
