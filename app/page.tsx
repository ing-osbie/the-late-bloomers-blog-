import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import AwardsSection from "@/components/AwardsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <ServicesSection />
        <AwardsSection />
      </div>
    </>
  );
}
