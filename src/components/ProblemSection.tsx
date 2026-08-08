import React, { useState } from 'react';
import {
  Search,
  MapPin,
  XCircle,
  CheckCircle2,
  AlertTriangle,
  UserCheck,
  Building2,
  Utensils,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';

interface ProblemSectionProps {
  onOpenCalculator: () => void;
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({ onOpenCalculator }) => {
  const [activeTab, setActiveTab] = useState<'restaurante' | 'industria' | 'servicios'>('restaurante');

  return (
    <section id="problema" className="py-14 sm:py-16 md:py-24 bg-slate-950 relative border-t border-slate-900">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/40 border border-red-500/30 text-red-400 text-xs font-semibold mb-4">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>La Realidad del Mercado Actual</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Muchos negocios pierden clientes{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-400 to-orange-400">
              antes de conocerlos.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Hoy en día, el primer contacto con un cliente ocurre en una pantalla. Si tu negocio solo existe en el mundo físico o en redes sociales informales, tus competidores se quedan con los mejores clientes.
          </p>
        </div>

        {/* Real-World Use Case Scenarios Switcher */}
        <div className="mb-12">
          <div className="flex justify-center gap-2 p-1.5 bg-slate-900/90 rounded-2xl border border-slate-800 max-w-2xl mx-auto">
            <button
              onClick={() => setActiveTab('restaurante')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                activeTab === 'restaurante'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Utensils className="w-4 h-4" />
              <span>Caso Restaurantes</span>
            </button>
            <button
              onClick={() => setActiveTab('industria')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                activeTab === 'industria'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Caso Industria & B2B</span>
            </button>
            <button
              onClick={() => setActiveTab('servicios')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                activeTab === 'servicios'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Servicios & Profesionales</span>
            </button>
          </div>
        </div>

        {/* Interactive Comparison Card (Invisible vs Nexo Digital Transformed) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-16">
          
          {/* Box 1: Invisible Traditional Business */}
          <div className="rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-red-900/40 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-red-500/80" />
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-950/80 text-red-400 border border-red-800/50 flex items-center gap-1.5">
                  <XCircle className="w-3.5 h-3.5" />
                  NEGOCIO INVISIBLE (Sin presencia profesional)
                </span>
                <span className="text-xs font-mono text-slate-500">Estado actual</span>
              </div>

              {activeTab === 'restaurante' && (
                <>
                  <h3 className="text-xl font-bold text-white mb-3">
                    "Si un cliente no encuentra información, probablemente elegirá otro lugar."
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    Un turista o un ejecutivo local busca en Google: <span className="text-amber-300 font-medium">"restaurantes de carne cerca de mí"</span>. Tu local tiene excelente sazón, pero no aparece en Google Maps ni tiene página web.
                  </p>
                  <ul className="space-y-3 text-xs text-slate-400 mb-6">
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>El cliente no encuentra menú con precios y teme sorpresas.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>No sabe si están abiertos o dónde aparcar exactamente.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span><strong>Resultado:</strong> El cliente camina 3 cuadras hacia el competidor que sí figura en Google.</span>
                    </li>
                  </ul>
                </>
              )}

              {activeTab === 'industria' && (
                <>
                  <h3 className="text-xl font-bold text-white mb-3">
                    "Un cliente puede necesitar un proveedor, pero primero buscará referencias online."
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    Un director de compras necesita contratar: <span className="text-amber-300 font-medium">"fabricación de estructuras metálicas"</span>. Tu taller tiene 15 años de experiencia, pero tu único medio es un teléfono celular.
                  </p>
                  <ul className="space-y-3 text-xs text-slate-400 mb-6">
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>No pueden evaluar proyectos anteriores ni capacidad instalada.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>No hay formulario para adjuntar planos ni solicitar cotizaciones formales.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span><strong>Resultado:</strong> El contrato corporativo se otorga a una empresa con sitio profesional.</span>
                    </li>
                  </ul>
                </>
              )}

              {activeTab === 'servicios' && (
                <>
                  <h3 className="text-xl font-bold text-white mb-3">
                    "Pérdida de credibilidad inmediata frente a la competencia."
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    Un cliente requiere un servicio especializado de mantenimiento o consultoría. Al buscarte en internet solo encuentra un perfil informal desactualizado.
                  </p>
                  <ul className="space-y-3 text-xs text-slate-400 mb-6">
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>Genera la sensación de ser un negocio improvisado o de bajo alcance.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>Imposible solicitar citas fuera de horas de atención telefónica.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span><strong>Resultado:</strong> Te obligan a competir únicamente por precio bajo.</span>
                    </li>
                  </ul>
                </>
              )}
            </div>

            <div className="p-3 rounded-xl bg-red-950/40 border border-red-900/60 text-xs font-medium text-red-300 flex items-center justify-between">
              <span>Impacto estimado:</span>
              <span className="font-bold text-red-400">Pérdida de 40% a 65% de clientes potenciales</span>
            </div>
          </div>

          {/* Box 2: Nexo Digital Transformed Business */}
          <div className="rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-cyan-500/40 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group shadow-xl shadow-cyan-500/5">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400" />
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  CON NEXO DIGITAL (Presencia Digital Pro)
                </span>
                <span className="text-xs font-mono text-cyan-400 font-semibold">Transformado</span>
              </div>

              {activeTab === 'restaurante' && (
                <>
                  <h3 className="text-xl font-bold text-white mb-3">
                    "Tu local destaca primero en Google Maps con Menú Digital y Reservas 1-Clic."
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    El mismo turista busca en Google: ve tu sitio web gastronómico con fotografías HD apetitosas, opiniones 5 estrellas e indicaciones de Waze.
                  </p>
                  <ul className="space-y-3 text-xs text-slate-300 mb-6">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Escanea el Menú QR en segundos y conoce tus especialidades.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Reserva mesa directamente a tu WhatsApp institucional.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span><strong>Resultado:</strong> Tu mesa está llena y ganas un cliente fiel y recomendador.</span>
                    </li>
                  </ul>
                </>
              )}

              {activeTab === 'industria' && (
                <>
                  <h3 className="text-xl font-bold text-white mb-3">
                    "Un portal corporativo que demuestra solidez, portafolio y cotizador online."
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    El director de compras ingresa a tu web: revisa fotos HD de tus obras anteriores, descarga el dossier en PDF y envía planos para cotizar.
                  </p>
                  <ul className="space-y-3 text-xs text-slate-300 mb-6">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Comprueba tu capacidad técnica y certificaciones de seguridad.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Recibes la solicitud con requerimientos específicos directo en tu email.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span><strong>Resultado:</strong> Cierras contratos de alto valor compitiendo por calidad, no por precio.</span>
                    </li>
                  </ul>
                </>
              )}

              {activeTab === 'servicios' && (
                <>
                  <h3 className="text-xl font-bold text-white mb-3">
                    "Marca respetada, atención 24/7 y generación continua de consultas."
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    Tus clientes encuentran un perfil impecable con testimonios reales, mapa de cobertura y botón directo para solicitar visita o asesoría.
                  </p>
                  <ul className="space-y-3 text-xs text-slate-300 mb-6">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Transmites el nivel de una gran firma nacional.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>Capturas clientes incluso fuera del horario de oficina.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span><strong>Resultado:</strong> Cobras tarifas acordes a tu verdadera experiencia.</span>
                    </li>
                  </ul>
                </>
              )}
            </div>

            <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-xs font-medium text-cyan-300 flex items-center justify-between">
              <span>Beneficio estimado:</span>
              <span className="font-bold text-cyan-400">+250% en captación de oportunidades</span>
            </div>
          </div>

        </div>

        {/* CTA to run immediate free diagnosis */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900/40 via-slate-900 to-cyan-900/40 border border-blue-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-cyan-400 shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">¿Quieres saber qué tan visible es tu negocio hoy?</h4>
              <p className="text-xs sm:text-sm text-slate-300">
                Toma nuestro test de 3 preguntas y calcula el nivel de presencia digital de tu empresa en 60 segundos.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenCalculator}
            className="w-full md:w-auto px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shrink-0 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
          >
            <span>Evaluar Mi Negocio Gratis</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
