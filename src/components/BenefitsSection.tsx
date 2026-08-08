import React from 'react';
import {
  Eye,
  ShieldCheck,
  Clock,
  Sparkles,
  MessageCircle,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { BENEFITS } from '../data/content';

interface BenefitsSectionProps {
  onOpenContact: () => void;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ onOpenContact }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Eye':
        return <Eye className="w-6 h-6" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      case 'Clock':
        return <Clock className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'MessageCircle':
        return <MessageCircle className="w-6 h-6" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="beneficios" className="py-14 sm:py-16 md:py-24 bg-slate-950 relative border-t border-slate-900">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-4">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Resultados para tu Negocio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            ¿Qué gana tu empresa al{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
              digitalizarse con Nexo?
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            No se trata solo de tener una página web bonita. Se trata de construir un activo comercial que genere valor real, reputación y nuevos clientes todos los meses.
          </p>
        </div>

        {/* Benefits Grid (6 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {BENEFITS.map((b, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl bg-slate-900/80 border border-slate-800 p-6 hover:border-cyan-500/50 hover:bg-slate-900 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              {/* Subtle gradient hover highlight */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${b.color} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}
              />

              <div className="relative">
                {/* Icon & Metric badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-cyan-400 flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-400/40 transition-all">
                    {getIcon(b.icon)}
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-slate-950 text-cyan-300 border border-slate-800">
                    {b.metric}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-cyan-200 transition-colors">
                  {b.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {b.description}
                </p>
              </div>

              <div className="relative pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-medium group-hover:text-slate-200">
                <span>Solución 100% incluida</span>
                <span className="text-cyan-400 font-bold group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="text-center bg-gradient-to-r from-blue-950/40 via-slate-900 to-cyan-950/40 p-8 rounded-2xl border border-blue-500/30">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
            Pasa al siguiente nivel en tu industria hoy mismo
          </h3>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto mb-6">
            Te entregamos todo listo para operar: desde el registro de tu dominio y diseño responsive, hasta la configuración en Google Maps y capacitación a tu equipo.
          </p>
          <button
            onClick={onOpenContact}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 hover:scale-[1.02] transition-all inline-flex items-center gap-2"
          >
            <span>Iniciar Mi Transformación Digital</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
