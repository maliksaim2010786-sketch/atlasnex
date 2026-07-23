import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { AiReadinessCalculator } from './components/AiReadinessCalculator';
import { IndustriesSection } from './components/IndustriesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TechStackSection } from './components/TechStackSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { ConsultationModal } from './components/ConsultationModal';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { Footer } from './components/Footer';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPrefilledService, setModalPrefilledService] = useState<string>('');
  const [modalPrefilledScope, setModalPrefilledScope] = useState<string>('');

  const handleOpenConsultation = () => {
    setModalPrefilledService('');
    setModalPrefilledScope('');
    setModalOpen(true);
  };

  const handleSelectServiceFromCard = (serviceName: string) => {
    setModalPrefilledService(serviceName);
    setModalPrefilledScope(`Interested in consultation for: ${serviceName}`);
    setModalOpen(true);
  };

  const handleSelectIndustryFromCard = (industryTitle: string) => {
    setModalPrefilledService('AI Strategy & Consulting');
    setModalPrefilledScope(`Industry specific inquiry for: ${industryTitle}`);
    setModalOpen(true);
  };

  const handleOpenWithScope = (summary: string) => {
    setModalPrefilledService('AI Strategy & Consulting');
    setModalPrefilledScope(summary);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      {/* Sticky Top Header Navigation */}
      <Navbar onOpenConsultation={handleOpenConsultation} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onOpenConsultation={handleOpenConsultation} />

        {/* About ATLASNEX Section */}
        <AboutSection onOpenConsultation={handleOpenConsultation} />

        {/* AI Services Grid */}
        <ServicesSection onSelectService={handleSelectServiceFromCard} />

        {/* Interactive AI Readiness & ROI Calculator */}
        <AiReadinessCalculator onOpenConsultationWithScope={handleOpenWithScope} />

        {/* Industries We Serve */}
        <IndustriesSection onSelectIndustry={handleSelectIndustryFromCard} />

        {/* Why Choose ATLASNEX */}
        <WhyChooseUs />

        {/* Technology Stack */}
        <TechStackSection />

        {/* Process Roadmap */}
        <ProcessSection />

        {/* Direct Contact & Inquiry Form */}
        <ContactSection
          initialService={modalPrefilledService}
          initialScope={modalPrefilledScope}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Consultation Popup Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        prefilledService={modalPrefilledService}
        prefilledScope={modalPrefilledScope}
      />

      {/* Floating Scroll To Top Button */}
      <ScrollToTopButton />
    </div>
  );
}
