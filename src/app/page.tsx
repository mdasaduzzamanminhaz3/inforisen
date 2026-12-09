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
    <div className="min-h-screen bg-[#070504] text-white">
      <Navbar />
      <main className="pt-24">
        <HeroSection/>
        <StatsSection/>
        <ServicesSection/>
        <HowItWorksSection/>
        <PaymentMethodsSection/>
        <FeaturesSection/>
        <StorySection/>
        <AdvantagesSection/>
        <WhoCanBenefitSection/>
        <AffiliateSection/>
        <WhyChooseUsSection/>
        <TestimonialsSection/>
        <CountryPanelsSection/>
        <FaqSection/>
        <BlogSection/>
        <PaymentGatewaysSection/>
      </main>
      <Footer/>
    </div>
  );
}