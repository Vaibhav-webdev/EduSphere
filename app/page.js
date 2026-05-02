import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import ProgramsSection from "@/components/ProgramsSection";
import LearningJourney from "@/components/LearningJourney";
import WhyChooseUs from "@/components/WhyChooseUs";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import DarkStatsSection from "@/components/DarkStatsSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
    <HeroSection />
    <TrustBar />
    <ProgramsSection />
    <LearningJourney />
    <WhyChooseUs />
    <StatsSection />
    <TestimonialsSection />
    <BlogSection />
    <CTASection />
    </>
  );
}
