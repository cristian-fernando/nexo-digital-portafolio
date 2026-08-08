import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { BenefitsSection } from './components/BenefitsSection';
import { ProcessSection } from './components/ProcessSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CalculatorSection } from './components/CalculatorSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LiveDemoModal } from './components/LiveDemoModal';
import { AssessmentModal } from './components/AssessmentModal';
import { StoryVideoModal } from './components/StoryVideoModal';
import { LeadFormData } from './types';
import { MessageSquare, Calculator } from 'lucide-react';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoType, setDemoType] = useState<'restaurante' | 'industria'>('restaurante');

  const [assessmentModalOpen, setAssessmentModalOpen] = useState(false);
  const [storyVideoOpen, setStoryVideoOpen] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<LeadFormData | null>(null);

  const scrollToContact = () => {
    const el = document.querySelector('#contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCalculator = () => {
    const el = document.querySelector('#calculadora');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenDemo = (type: 'restaurante' | 'industria') => {
    setDemoType(type);
    setDemoModalOpen(true);
  };

  const handleLeadSuccess = (lead: LeadFormData) => {
    setSubmittedLead(lead);
    setAssessmentModalOpen(true);
  };

  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-[#0B0F19] text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Global Navbar */}
      <Header
        onOpenContact={scrollToContact}
        onOpenCalculator={scrollToCalculator}
      />

      {/* Main Sections */}
      <main className="w-full max-w-full overflow-x-hidden">
        {/* 1. Hero principal */}
        <Hero
          onOpenContact={scrollToContact}
          onOpenDemoModal={handleOpenDemo}
          onOpenStoryVideo={() => setStoryVideoOpen(true)}
        />

        {/* 2. El problema */}
        <ProblemSection
          onOpenCalculator={scrollToCalculator}
        />

        {/* 3. Nuestra solución */}
        <SolutionSection
          onOpenContact={scrollToContact}
          onOpenDemoModal={handleOpenDemo}
        />

        {/* 4. Sección de beneficios */}
        <BenefitsSection
          onOpenContact={scrollToContact}
        />

        {/* 5. Proceso de trabajo */}
        <ProcessSection
          onOpenContact={scrollToContact}
        />

        {/* 6. Casos de uso */}
        <CaseStudiesSection
          onOpenContact={scrollToContact}
          onOpenDemoModal={handleOpenDemo}
        />

        {/* Interactive Digital Readiness Calculator */}
        <CalculatorSection
          onOpenContact={scrollToContact}
        />

        {/* 7. Formulario de contacto */}
        <ContactSection
          onSuccessSubmitted={handleLeadSuccess}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenContact={scrollToContact}
        onOpenCalculator={scrollToCalculator}
      />

      {/* Interactive Live Demo Modal */}
      <LiveDemoModal
        isOpen={demoModalOpen}
        type={demoType}
        onClose={() => setDemoModalOpen(false)}
        onOpenContact={scrollToContact}
      />

      {/* Post-submission Diagnosis Receipt Modal */}
      <AssessmentModal
        isOpen={assessmentModalOpen}
        lead={submittedLead}
        onClose={() => setAssessmentModalOpen(false)}
      />

      {/* Storytelling Video Modal */}
      <StoryVideoModal
        isOpen={storyVideoOpen}
        onClose={() => setStoryVideoOpen(false)}
      />

      {/* Quick Floating Action Button (Bottom Right) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2">
        <button
          onClick={scrollToCalculator}
          className="hidden sm:flex px-4 py-2.5 rounded-full bg-slate-900/90 border border-cyan-500/50 text-cyan-300 text-xs font-semibold shadow-2xl backdrop-blur-md hover:bg-slate-800 transition-all items-center gap-2 group"
        >
          <Calculator className="w-4 h-4 text-cyan-400 group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline">Diagnosticar Mi Negocio</span>
        </button>

        <button
          onClick={scrollToContact}
          className="px-5 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold shadow-2xl shadow-cyan-500/30 hover:scale-105 transition-all flex items-center gap-2"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Evaluar Gratis</span>
        </button>
      </div>

    </div>
  );
}
