import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DemoAppSection from "@/components/DemoAppSection";
import FeaturesSection from "@/components/FeaturesSection";
import MakeOrder from "@/components/MakeOrder";
import PricingSection from "@/components/PricingSection";
import PromoSection from "@/components/PromoSection";
import TestimonialSection from "@/components/TestimonialSection";
import Footer from "@/components/Footer";
import ChatbotAI from "@/components/ChatbotAI";
import ScrollLeavesOverlay from "@/components/ScrollLeavesOverlay";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#EFE8DD] text-[#303841]">
      <ScrollLeavesOverlay />
      <Navbar />
      <HeroSection />
      <DemoAppSection />
      <FeaturesSection />
      {/* <PricingSection /> */}
      <MakeOrder />
      <PromoSection />
      <TestimonialSection />
      <Footer />
      <ChatbotAI />
    </main>
  );
}
