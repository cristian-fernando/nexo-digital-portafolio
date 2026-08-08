import React, { useState } from 'react';
import {
  Utensils,
  Building2,
  CheckCircle2,
  XCircle,
  Quote,
  TrendingUp,
  ArrowRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { CASE_STUDIES } from '../data/content';

interface CaseStudiesSectionProps {
  onOpenContact: () => void;
  onOpenDemoModal: (type: 'restaurante' | 'industria') => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onOpenContact,
  onOpenDemoModal,
}) => {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  const currentCase = CASE_STUDIES[activeCaseIdx];

  const handleNext = () => {
    setActiveCaseIdx((prev) => (prev + 1) % CASE_STUDIES.length);
  };

  const handlePrev = () => {
    setActiveCaseIdx((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);
  };

  return (
    <section id="casos" className="py-14 sm:py-16 md:py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-4">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Casos Reales de Transformación</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              De negocios invisibles a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
                líderes digitales en su sector.
              </span>
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all"
              aria-label="Caso anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-slate-400">
              {activeCaseIdx + 1} / {CASE_STUDIES.length}
            </span>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all"
              aria-label="Caso siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Active Case Study Display */}
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Top Info Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-950 text-blue-300 border border-blue-800 flex items-center gap-1.5">
                {currentCase.category === 'Restaurante' ? (
                  <Utensils className="w-3.5 h-3.5" />
                ) : (
                  <Building2 className="w-3.5 h-3.5" />
                )}
                <span>Sector: {currentCase.category}</span>
              </span>
              <h3 className="text-xl font-extrabold text-white">{currentCase.clientName}</h3>
            </div>

            <button
              onClick={() =>
                onOpenDemoModal(currentCase.category === 'Restaurante' ? 'restaurante' : 'industria')
              }
              className="px-4 py-2 rounded-xl bg-cyan-950/60 border border-cyan-800/60 hover:bg-cyan-900/60 text-cyan-300 text-xs font-semibold transition-all flex items-center gap-2"
            >
              <span>Ver Prototipo Interactivo en Vivo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <h4 className="text-2xl sm:text-3xl font-bold text-white mb-8">
            "{currentCase.title}"
          </h4>

          {/* Comparative Grid: ANTES vs DESPUÉS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            
            {/* ANTES */}
            <div className="p-6 rounded-2xl bg-slate-950/80 border border-red-900/30 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded text-xs font-bold bg-red-950 text-red-400 border border-red-900/50 flex items-center gap-1.5">
                  <XCircle className="w-3.5 h-3.5" />
                  SITUACIÓN ANTES
                </span>
                <span className="text-[11px] font-mono text-slate-500">Facebook único / Boca a boca</span>
              </div>

              <div className="h-44 rounded-xl overflow-hidden mb-4 relative">
                <img
                  src={currentCase.before.image}
                  alt={currentCase.before.title}
                  className="w-full h-full object-cover grayscale brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <span className="absolute bottom-3 left-3 px-2 py-1 rounded bg-slate-950/90 text-[10px] text-red-400 font-mono">
                  Presencia Limitada
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {currentCase.before.description}
              </p>

              <div className="space-y-2 pt-2 border-t border-slate-900">
                {currentCase.before.metrics.map((m, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-red-400 font-medium">
                    <XCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* DESPUÉS */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border border-cyan-500/40 relative shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded text-xs font-bold bg-cyan-950 text-cyan-300 border border-cyan-800/60 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  RESULTADO CON NEXO DIGITAL
                </span>
                <span className="text-[11px] font-mono text-cyan-400 font-bold">Transformado 24/7</span>
              </div>

              <div className="h-44 rounded-xl overflow-hidden mb-4 relative">
                <img
                  src={currentCase.after.image}
                  alt={currentCase.after.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-2 py-1 rounded bg-cyan-500 text-[10px] text-slate-950 font-bold">
                  Sitioweb & Google Maps #1
                </span>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed mb-4">
                {currentCase.after.description}
              </p>

              {/* Metrics highlighted */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
                {currentCase.after.metrics.map((m, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-cyan-950/50 border border-cyan-800/50 text-[11px] font-bold text-cyan-300 text-center">
                    {m}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
                {currentCase.after.features.map((f, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-full text-[10px] bg-slate-800 text-slate-300 font-medium">
                    ✓ {f}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Testimonial Quote */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-4">
            <Quote className="w-8 h-8 text-cyan-400 shrink-0 opacity-80" />
            <div>
              <p className="text-sm sm:text-base italic text-slate-200 mb-3">
                "{currentCase.testimonial.quote}"
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">{currentCase.testimonial.author}</span>
                <span className="text-xs text-slate-500">•</span>
                <span className="text-xs text-cyan-400 font-mono">{currentCase.testimonial.role}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
