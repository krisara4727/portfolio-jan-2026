import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { BackendShowcaseSection } from "@/components/sections/backend-showcase";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <BackendShowcaseSection />
      <ExperienceSection />
      <ContactSection />

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Krishna Chivte. All rights reserved.
          </p>
          <p className="mt-2">
            Built with Next.js, TypeScript, Tailwind CSS, and NestJS
          </p>
        </div>
      </footer>
    </main>
  );
}
