import { AdvantagesSection } from "@/components/sections/AdvantagesSection";
import { AffiliateSection } from "@/components/sections/AffiliateSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { CountryPanelsSection } from "@/components/sections/CountryPanelsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { Navbar } from "@/components/sections/Navbar";
import { PaymentGatewaysSection } from "@/components/sections/PaymentGatewaysSection";
import { PaymentMethodsSection } from "@/components/sections/PaymentMethodsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { StorySection } from "@/components/sections/StorySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhoCanBenefitSection } from "@/components/sections/WhoCanBenefitSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#070504] text-white selection:bg-[#FF6B1A] selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-[#FF6B1A] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="w-full focus:outline-none">
        <HeroSection />
        <StatsSection />
        <ServicesSection />
        <HowItWorksSection />
        <PaymentMethodsSection />
        <FeaturesSection />
        <StorySection />
        <AdvantagesSection />
        <WhoCanBenefitSection />
        <AffiliateSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <CountryPanelsSection />
        <FaqSection />
        <BlogSection />
        <PaymentGatewaysSection />
      </main>

      <Footer />
    </div>
  );
}