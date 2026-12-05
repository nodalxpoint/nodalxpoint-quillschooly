import Hero from "@/components/home/Hero";
import FeatureStrip from "@/components/home/FeatureStrip";
import Highlights from "@/components/home/Highlights";
import Modules from "@/components/home/Modules";
import PortalsScroll from "@/components/home/PortalsScroll";
import Stats from "@/components/home/Stats";
import WhatsAppSection from "@/components/home/WhatsAppSection";
import HowItWorks from "@/components/home/HowItWorks";
import WhyUs from "@/components/home/WhyUs";
import PricingTeaser from "@/components/home/PricingTeaser";
import AboutBand from "@/components/home/AboutBand";
import Faq from "@/components/home/Faq";
import Cta from "@/components/home/Cta";
import { FAQS } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureStrip />
      <Highlights />
      <Modules />
      <PortalsScroll />
      <Stats />
      <WhatsAppSection />
      <HowItWorks />
      <WhyUs />
      <PricingTeaser />
      <AboutBand />
      <Faq items={FAQS.slice(0, 6)} />
      <Cta />
    </>
  );
}
