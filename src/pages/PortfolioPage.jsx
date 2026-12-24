import { useMemo, useState } from 'react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { ResumeModal } from '../components/ResumeModal';
import { SITE_CONFIG } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';
import { AboutSection } from '../sections/AboutSection';
import { CertificationsSection } from '../sections/CertificationsSection';
import { ContactSection } from '../sections/ContactSection';
import { EducationSection } from '../sections/EducationSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { HeroSection } from '../sections/HeroSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { ShowcaseGallerySection } from '../sections/ShowcaseGallerySection';
import { SkillsSection } from '../sections/SkillsSection';

export function PortfolioPage() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const sectionIds = useMemo(
    () => SITE_CONFIG.navigation.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  return (
    <div className="min-h-screen flex flex-col bg-[#0F172A] text-[#F8FAFC]">
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ShowcaseGallerySection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
