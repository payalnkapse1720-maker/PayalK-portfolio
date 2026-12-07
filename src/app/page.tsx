import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { creativeContent } from "@/content/creative";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="w-full pt-20 bg-transparent min-h-[calc(100vh-140px)] flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        {creativeContent.items.length > 0 && (
          <section
            id={creativeContent.sectionId}
            className="w-full py-24 relative scroll-mt-24"
          />
        )}
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
