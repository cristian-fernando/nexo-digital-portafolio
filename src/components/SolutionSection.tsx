import React, { useState } from 'react';
import {
  Utensils,
  Building2,
  UserCheck,
  Wrench,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Smartphone,
  QrCode,
  MapPin,
  MessageSquare,
  Camera,
  Star,
  FileText,
  Briefcase,
  ShieldCheck,
  Search,
  Cpu,
  Layers,
} from 'lucide-react';
import { SOLUTIONS_DATA } from '../data/content';
import { BusinessType } from '../types';

interface SolutionSectionProps {
  onOpenContact: () => void;
  onOpenDemoModal: (type: 'restaurante' | 'industria') => void;
}

export const SolutionSection: React.FC<SolutionSectionProps> = ({
  onOpenContact,
  onOpenDemoModal,
}) => {
  const [selectedTab, setSelectedTab] = useState<BusinessType>('restaurante');

  const activeEcosystem = SOLUTIONS_DATA.find((s) => s.id === selectedTab) || SOLUTIONS_DATA[0];

  // Helper icon map
  const getIcon = (name: string) => {
    switch (name) {
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'QrCode':
        return <QrCode className="w-5 h-5" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5" />;
      case 'Camera':
        return <Camera className="w-5 h-5" />;
      case 'Star':
        return <Star className="w-5 h-5" />;
      case 'FileText':
        return <FileText className="w-5 h-5" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Search':
        return <Search className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      default:
        return <CheckCircle2 className="w-5 h-5" />;
    }
  };

  return (
    <section id="solucion" className="py-14 sm:py-16 md:py-24 bg-[#0B0F19] relative border-t border-slate-900">
      {/* Background illumination */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-4">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>Nuestra Solución Integral</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Creamos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
              Ecosistemas Digitales
            </span>{' '}
            a la medida de tu sector.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            No vendemos páginas genéricas. Diseñamos la infraestructura exacta que necesita tu tipo de negocio para transmitir máxima confianza y generar clientes.
          </p>
        </div>

        {/* Tab Navigation buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {SOLUTIONS_DATA.map((eco) => {
            const isSelected = eco.id === selectedTab;
            return (
              <button
                key={eco.id}
                onClick={() => setSelectedTab(eco.id)}
                className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center gap-2.5 ${
                  isSelected
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25 border border-cyan-400/30 scale-105'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {eco.id === 'restaurante' && <Utensils className="w-4 h-4" />}
                {eco.id === 'industria' && <Building2 className="w-4 h-4" />}
                {eco.id === 'servicios' && <Wrench className="w-4 h-4" />}
                {eco.id === 'profesional' && <UserCheck className="w-4 h-4" />}
                <span>{eco.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Ecosystem Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Feature Cards Grid (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Sector Header Badge */}
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800 mb-3">
                {activeEcosystem.badge}
              </span>
              <h3 className="text-2xl font-bold text-white mb-2">
                {activeEcosystem.title}
              </h3>
              <p className="text-sm text-slate-300">
                {activeEcosystem.subtitle}
              </p>
            </div>

            {/* List of features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeEcosystem.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 hover:bg-slate-900 transition-all group"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 text-cyan-400 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all">
                    {getIcon(feat.icon)}
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1.5">{feat.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>

            {/* Action inside ecosystem */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenContact}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all flex items-center gap-2"
              >
                <span>Solicitar Ecosistema para mi Negocio</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {(selectedTab === 'restaurante' || selectedTab === 'industria') && (
                <button
                  onClick={() => onOpenDemoModal(selectedTab as 'restaurante' | 'industria')}
                  className="px-5 py-3 rounded-xl bg-slate-900 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 font-semibold text-sm transition-all flex items-center gap-2"
                >
                  <span>Probar Demo interactivo de {selectedTab}</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

          {/* Interactive Device / SaaS Preview Box (Right 5 Cols) */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border border-slate-800 p-5 shadow-2xl overflow-hidden relative">
              
              {/* Header inside device */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>
                <div className="px-3 py-1 rounded-full bg-slate-800 text-[10px] font-mono text-slate-300 border border-slate-700">
                  https://mi-negocio.nexo.digital
                </div>
              </div>

              {/* Simulated UI Content */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                
                {/* Brand Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-900">
                  <div>
                    <h4 className="text-sm font-bold text-white">
                      {activeEcosystem.mockupData.heading}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {activeEcosystem.mockupData.subheading}
                    </p>
                  </div>
                  <span className="px-2 py-1 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    VERIFICADO
                  </span>
                </div>

                {/* Badge text */}
                <div className="px-3 py-2 rounded-lg bg-blue-950/40 border border-blue-800/40 text-xs text-blue-300 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{activeEcosystem.mockupData.badgeText}</span>
                </div>

                {/* List of features */}
                <div className="space-y-2 pt-1">
                  <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                    Módulos Activos en esta Solución:
                  </p>
                  {activeEcosystem.mockupData.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 text-xs text-slate-200 flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        {item}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">OK</span>
                    </div>
                  ))}
                </div>

                {/* Simulated Interactive Trigger */}
                <div className="pt-2">
                  <button
                    onClick={onOpenContact}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs shadow-md text-center hover:opacity-95 transition-all"
                  >
                    Digitalizar mi {activeEcosystem.title.split(' ')[0]} Ahora
                  </button>
                </div>

              </div>

              {/* Bottom footer badge */}
              <p className="text-[11px] text-slate-500 text-center mt-4 font-mono">
                Estructura 100% optimizada para dispositivos móviles y Google SEO Local.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
