import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { AchievementsSection } from './components/AchievementsSection';
import { SkillsSection } from './components/SkillsSection';
import { FreelanceSection } from './components/FreelanceSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';
import { Project } from './data/portfolioData';
import { ProfessionalExperienceSection } from './components/ProfessionalExperienceSection';
import { PositionsResponsibilitySection } from './components/PositionsResponsibilitySection';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [serviceInquiry, setServiceInquiry] = useState<{
    serviceTitle: string;
    scopeSummary: string;
  } | null>(null);

  // Sync theme with HTML class
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleSelectServiceForInquiry = (serviceTitle: string, scopeSummary: string) => {
    setServiceInquiry({ serviceTitle, scopeSummary });
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDiscussProject = (projectTitle: string) => {
    setServiceInquiry({
      serviceTitle: projectTitle,
      scopeSummary: `Interested in discussing architecture, system design, or engineering similar to ${projectTitle}.`,
    });
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
      {/* Top Navigation */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Sections */}
      <main>
        {/* Split Hero Section with Quantitative Impact Strip */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* Professional Experience */}
        <ProfessionalExperienceSection />

        {/* Selected Works & Deep Case Studies */}
        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />

        {/* Leadership and College Responsibilities */}
        <PositionsResponsibilitySection />

        {/* Achievements, Honors & Industry Milestones */}
        <AchievementsSection />

        {/* Comprehensive Skills & Architecture Principles */}
        <SkillsSection />

        {/* Freelance & Advisory Offerings with Interactive Scope Estimator */}
        <FreelanceSection onSelectServiceForInquiry={handleSelectServiceForInquiry} />

        {/* Dedicated Contact Form with Mailto and Copy Fallback */}
        <ContactSection initialServiceInquiry={serviceInquiry} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Deep Case Study Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscussProject={handleDiscussProject}
      />

      {/* ATS-Optimized Printable Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
