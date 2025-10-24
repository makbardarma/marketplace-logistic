import HeroSection from "@/components/sections/home/HeroSection";
import FeaturesSection from "@/components/sections/home/FeaturesSection";
import WorkflowSection from "@/components/sections/home/WorkflowSection";
import PartnersSection from "@/components/sections/home/PartnersSection";
import TestimonialsSection from "@/components/sections/home/TestimonialsSection";
import CTASection from "@/components/sections/home/CTASection";
import PublicLayout from "@/components/layouts/PublicLayout";

export default function HomePage() {
  return (
    <PublicLayout>
      <HeroSection />
      <FeaturesSection />
      <WorkflowSection />
      <PartnersSection />
      <TestimonialsSection />
      <CTASection />
    </PublicLayout>
  );
}
