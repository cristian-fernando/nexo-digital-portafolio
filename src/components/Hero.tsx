import React, { useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  Building2,
  Utensils,
  MapPin,
  MessageSquare,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Globe,
  FileText,
  Search,
  PlayCircle,
  TrendingUp,
} from 'lucide-react';
import { HERO_METRICS } from '../data/content';

interface HeroProps {
  onOpenContact: () => void;
  onOpenDemoModal: (type: 'restaurante' | 'industria') => void;
  onOpenStoryVideo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onOpenDemoModal, onOpenStoryVideo }) => {
  const [activePreviewTab, setActivePreviewTab] = useState<'restaurante' | 'industria'>('restaurante');


  return (
    <section className="relative pt-24 pb-10 sm:pt-28 sm:pb-14 md:pt-40 md:pb-28 overflow-hidden bg-[#0B0F19]">
      {/* Background ambient lighting glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-6 shadow-inner shadow-blue-500/10">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Transformación Digital para Negocios Tradicionales</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
              Tu negocio ya existe.{' '}
              <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-300">
                Ahora haz que el mundo lo encuentre.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
              Ayudamos a restaurantes, industrias y empresas tradicionales a construir una presencia digital profesional que proyecte confianza y atraiga clientes todos los días.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto mb-4 sm:mb-10">
              <button
                onClick={onOpenContact}
                className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white font-bold text-base shadow-xl shadow-blue-600/30 hover:shadow-cyan-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-3"
              >
                <span>Quiero digitalizar mi negocio</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenStoryVideo}
                className="px-7 py-4 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-slate-600 text-slate-200 hover:text-white font-semibold text-base backdrop-blur-sm transition-all flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-5 h-5 text-cyan-400" />
                <span>Ver transformación en 10 segundos</span>
              </button>
            </div>

            {/* Micro guarantees */}
            <div className="hidden sm:flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Sin tecnicismos complicados</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Llave en mano en 7 días</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Soporte continuo</span>
              </div>
            </div>

          </div>

          {/* Right Column: Conceptual Interactive Visual */}
          <div className="hidden lg:block lg:col-span-5 relative">
            
            {/* Outer card frame */}
            <div className="relative rounded-2xl bg-slate-900/80 border border-slate-800 p-5 shadow-2xl backdrop-blur-xl">
              
              {/* Header inside preview */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400">nexo-ecosistema-v2.0</span>
                </div>

                {/* Sector Switcher tabs */}
                <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800">
                  <button
                    onClick={() => setActivePreviewTab('restaurante')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                      activePreviewTab === 'restaurante'
                        ? 'bg-blue-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Utensils className="w-3.5 h-3.5" />
                    <span>Restaurante</span>
                  </button>
                  <button
                    onClick={() => setActivePreviewTab('industria')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all flex items-center gap-1.5 ${
                      activePreviewTab === 'industria'
                        ? 'bg-blue-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Industria</span>
                  </button>
                </div>
              </div>

              {/* Physical to Digital Connection Flow Visualization */}
              <div className="space-y-4">
                
                {/* Step 1: Physical Storefront Box */}
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                      {activePreviewTab === 'restaurante' ? (
                        <Utensils className="w-5 h-5" />
                      ) : (
                        <Building2 className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                        {activePreviewTab === 'restaurante'
                          ? 'Local Físico & Tradicional'
                          : 'Planta Industrial / Taller'}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        {activePreviewTab === 'restaurante'
                          ? 'Solo redes básicas y clientela local'
                          : 'Ventas limitadas a recomendación boca a boca'}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded text-[10px] font-mono bg-slate-800 text-slate-400">
                    ANTES
                  </span>
                </div>

                {/* Node Connection Beam */}
                <div className="relative py-1 flex items-center justify-center">
                  <div className="w-full h-[2px] bg-gradient-to-r from-amber-500/40 via-blue-500 to-cyan-400" />
                  <div className="absolute px-3 py-1 rounded-full bg-[#0B0F19] border border-cyan-500/40 text-[10px] font-mono text-cyan-300 flex items-center gap-1 shadow-lg shadow-cyan-500/20">
                    <Globe className="w-3 h-3 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
                    <span>Nexo Core Digital Sync</span>
                  </div>
                </div>

                {/* Step 2: Modern Digital Platform Output */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-cyan-500/40 shadow-inner">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-cyan-400" />
                      Presencia Digital Profesional (AHORA)
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                      EN VIVO 24/7
                    </span>
                  </div>

                  {activePreviewTab === 'restaurante' ? (
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2 text-slate-200">
                        <MapPin className="w-4 h-4 text-red-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-[11px]">Google Maps</p>
                          <p className="text-[10px] text-slate-400">Verificado & #1 SEO</p>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2 text-slate-200">
                        <QrCode className="w-4 h-4 text-cyan-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-[11px]">Menú Digital QR</p>
                          <p className="text-[10px] text-slate-400">Fotos HD & Precios</p>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2 text-slate-200">
                        <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-[11px]">WhatsApp Directo</p>
                          <p className="text-[10px] text-slate-400">Reservas 1-Clic</p>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2 text-slate-200">
                        <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-[11px]">Web Gastronómica</p>
                          <p className="text-[10px] text-slate-400">Optimizado Turistas</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2 text-slate-200">
                        <FileText className="w-4 h-4 text-blue-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-[11px]">Cotización RFQ</p>
                          <p className="text-[10px] text-slate-400">Adjunta Planos CAD</p>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2 text-slate-200">
                        <Building2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-[11px]">Portafolio B2B</p>
                          <p className="text-[10px] text-slate-400">Fichas de Obras</p>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2 text-slate-200">
                        <Search className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-[11px]">SEO Industrial</p>
                          <p className="text-[10px] text-slate-400">Búsquedas Directas</p>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2 text-slate-200">
                        <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                        <div>
                          <p className="font-semibold text-[11px]">Certificaciones</p>
                          <p className="text-[10px] text-slate-400">Normas & ISO</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Interactive Trigger Demo button */}
                  <button
                    onClick={() => onOpenDemoModal(activePreviewTab)}
                    className="w-full mt-3 py-2 px-3 rounded-lg bg-slate-800/90 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-cyan-300 flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Probar demostración interactiva de {activePreviewTab === 'restaurante' ? 'Menú Restaurante' : 'Catálogo Industrial'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>

            {/* Floating metric highlight badge */}
            <div className="absolute -bottom-6 -left-4 sm:left-6 p-3 rounded-xl bg-slate-900/95 border border-blue-500/40 shadow-xl backdrop-blur-md flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Conversión Promedio</p>
                <p className="text-sm font-bold text-white">+340% más contactos en Google</p>
              </div>
            </div>

          </div>

        </div>

        {/* Metrics Banner */}
        <div className="hidden md:grid mt-20 pt-10 border-t border-slate-800/80 grid-cols-4 gap-6">
          {HERO_METRICS.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                {item.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                {item.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
