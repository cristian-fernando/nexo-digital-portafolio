import React, { useState } from 'react';
import {
  Search,
  Layout,
  Code2,
  Rocket,
  CheckCircle2,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { STEPS } from '../data/content';

interface ProcessSectionProps {
  onOpenContact: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenContact }) => {
  const [activeStep, setActiveStep] = useState(0);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Search':
        return <Search className="w-5 h-5" />;
      case 'Layout':
        return <Layout className="w-5 h-5" />;
      case 'Code2':
        return <Code2 className="w-5 h-5" />;
      case 'Rocket':
        return <Rocket className="w-5 h-5" />;
      default:
        return <CheckCircle2 className="w-5 h-5" />;
    }
  };

  return (
    <section id="proceso" className="py-14 sm:py-16 md:py-24 bg-[#0B0F19] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-4">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Metodología Ágil & Transparente</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Nuestro proceso en{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
              4 pasos sencillos
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Sin complicación técnica para ti. Nosotros nos encargamos de todo el trabajo pesado de diseño, redacción y configuración digital.
          </p>
        </div>

        {/* Desktop 4-Step Cards Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {STEPS.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border relative flex flex-col justify-between ${
                  isActive
                    ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-cyan-400 shadow-xl shadow-cyan-500/10 scale-[1.02]'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                {/* Top Number & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                      {step.number}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-cyan-500 text-slate-950 font-bold'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {getIcon(step.icon)}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1">{step.title}</h3>
                  <p className="text-xs font-mono text-cyan-400 mb-3">{step.subtitle}</p>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {step.description}
                  </p>
                </div>

                {/* Bullet details */}
                <div className="pt-4 border-t border-slate-800/80 space-y-2">
                  {step.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-[11px] text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Step Spotlight Detail */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-bold flex items-center justify-center text-xl shrink-0">
              {STEPS[activeStep].number}
            </div>
            <div>
              <h4 className="text-base font-bold text-white">
                Paso {activeStep + 1}: {STEPS[activeStep].title} — {STEPS[activeStep].subtitle}
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                Tiempo estimado de ejecución: <span className="text-cyan-400 font-mono">1 a 2 días hábiles</span>
              </p>
            </div>
          </div>

          <button
            onClick={onOpenContact}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm shadow-lg hover:scale-105 transition-all shrink-0 flex items-center justify-center gap-2"
          >
            <span>Iniciar el Paso 1 Gratis</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
