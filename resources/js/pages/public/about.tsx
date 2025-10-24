import HeroAboutSection from "@/components/sections/about/HeroAboutSection";
import CompanyProfileSection from "@/components/sections/about/CompanyProfileSection";
import VisionMissionSection from "@/components/sections/about/VisionMissionSection";
import CoreValuesSection from "@/components/sections/about/CoreValuesSection";
import TeamSection from "@/components/sections/about/TeamSection";
import PublicLayout from "@/components/layouts/PublicLayout";

export default function AboutPage() {
  return (
    <PublicLayout>
      <div className="pt-20">
        <HeroAboutSection />
        <CompanyProfileSection />
        <VisionMissionSection />
        <CoreValuesSection />
        <TeamSection />
      </div>
    </PublicLayout>
  );
}
