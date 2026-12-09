import { HeroSection } from "@/components/sections/HeroSection";
import { Navbar } from "@/components/sections/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070504] text-white">
      <Navbar />
      <main className="pt-24">
        <HeroSection/>
      </main>
    </div>
  );
}