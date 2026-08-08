import React, { useState } from 'react';
import {
  X,
  Utensils,
  Building2,
  MapPin,
  QrCode,
  MessageSquare,
  Star,
  Phone,
  CheckCircle2,
  FileText,
  Download,
  Share2,
  Calendar,
  Layers,
  Search,
} from 'lucide-react';

interface LiveDemoModalProps {
  isOpen: boolean;
  type: 'restaurante' | 'industria';
  onClose: () => void;
  onOpenContact: () => void;
}

export const LiveDemoModal: React.FC<LiveDemoModalProps> = ({
  isOpen,
  type,
  onClose,
  onOpenContact,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'menu' | 'reservas' | 'mapa'>('menu');
  const [indTab, setIndTab] = useState<'portafolio' | 'rfq' | 'maquinaria'>('portafolio');
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header bar */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center font-bold">
              {type === 'restaurante' ? <Utensils className="w-5 h-5" /> : <Building2 className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white">
                  Demo Interactivo — {type === 'restaurante' ? 'Restaurante & Menú QR' : 'Portal Industrial B2B'}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-cyan-500/20 text-cyan-300 font-mono">
                  DEMO EN VIVO
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Así es como tus clientes interactúan con tu negocio transformado por Nexo Digital.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {type === 'restaurante' ? (
            /* RESTAURANT INTERACTIVE DEMO */
            <div className="space-y-6">
              
              {/* Brand Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center font-bold text-2xl">
                    🥩
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white">Asador Don Mario</h3>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        ⭐ 4.9 (420+ Google)
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">Cortes Prime, Vinos & Cocina Tradicional</p>
                    <p className="text-[11px] text-cyan-400 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" /> Av. Principal #450, Centro Histórico
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('menu')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${activeTab === 'menu' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                  >
                    Menú QR
                  </button>
                  <button
                    onClick={() => setActiveTab('reservas')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${activeTab === 'reservas' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                  >
                    Reservar Mesa
                  </button>
                  <button
                    onClick={() => setActiveTab('mapa')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${activeTab === 'mapa' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                  >
                    Cómo Llegar
                  </button>
                </div>
              </div>

              {/* Tab 1: Menú QR */}
              {activeTab === 'menu' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <QrCode className="w-4 h-4 text-cyan-400" />
                      Menú Gastronómico Digital HD (Visualización de Cliente)
                    </h4>
                    <span className="text-xs text-slate-400 font-mono">Actualizado hoy</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-4">
                      <img
                        src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=150&q=80"
                        alt="Tomahawk"
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-white">Tomahawk Steak 800g</h5>
                          <span className="text-xs font-bold text-amber-400 font-mono">$48.00</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">Corte importado Angus con mantequilla de hierbas y sal marina.</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-4">
                      <img
                        src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=150&q=80"
                        alt="Ribeye"
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-white">Ribeye a las Brasas</h5>
                          <span className="text-xs font-bold text-amber-400 font-mono">$36.00</span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5">Madurado 21 días, acompañado de papas rústicas al romero.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Reservas */}
              {activeTab === 'reservas' && (
                <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-4">
                  <h4 className="text-base font-bold text-white">Reserva Inmediata vía WhatsApp Institucional</h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    El cliente no llena formularios molestos. El botón envía una plantilla estructurada directamente a tu teléfono de recepción.
                  </p>
                  <a
                    href="https://wa.me/?text=Hola%2C%20quisiera%20reservar%20una%20mesa%20para%202%20personas%20hoy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-lg"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Enviar Solicitud de Reserva por WhatsApp</span>
                  </a>
                </div>
              )}

              {/* Tab 3: Mapa */}
              {activeTab === 'mapa' && (
                <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">Ubicación y Google Maps Verificado</h4>
                      <p className="text-xs text-slate-400">Optimizamos tu ficha de Google Business para salir de primero.</p>
                    </div>
                    <span className="px-3 py-1 rounded bg-blue-950 text-blue-300 text-xs font-bold">100% SEO Local</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs text-slate-300">
                    <span className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-red-400" />
                      Av. Principal #450, San José (A 200m del Parque Central)
                    </span>
                    <span className="font-mono text-cyan-400">Waze & Google Ready</span>
                  </div>
                </div>
              )}

            </div>
          ) : (
            /* INDUSTRIAL B2B INTERACTIVE DEMO */
            <div className="space-y-6">
              
              {/* Brand Header */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-500/40 text-blue-400 flex items-center justify-center font-bold text-2xl">
                    🏭
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">MetalVanguardia Industrial B2B</h3>
                    <p className="text-xs text-slate-400">Fabricación de Estructuras Metalmecánicas & Maquinados CNC</p>
                    <p className="text-[11px] text-cyan-400 font-mono mt-1">ISO 9001:2015 Certificado · Operación Nacional</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIndTab('portafolio')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${indTab === 'portafolio' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                  >
                    Portafolio Obras
                  </button>
                  <button
                    onClick={() => setIndTab('rfq')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${indTab === 'rfq' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
                  >
                    Cotizador RFQ
                  </button>
                </div>
              </div>

              {indTab === 'portafolio' && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-white">Catálogo de Proyectos Industriales Concluidos</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                      <img
                        src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80"
                        alt="Nave Industrial"
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <h5 className="text-xs font-bold text-white">Construcción Nave Logística 4,500m²</h5>
                      <p className="text-[11px] text-slate-400 mt-1">Estructura pesada de acero en caliente, pernos de anclaje de alta resistencia.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                      <img
                        src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80"
                        alt="Torno CNC"
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <h5 className="text-xs font-bold text-white">Mantenimiento de Turbinas & Maquinados CNC</h5>
                      <p className="text-[11px] text-slate-400 mt-1">Tolerancias de precisión micrónica para industria farmacéutica.</p>
                    </div>
                  </div>
                </div>
              )}

              {indTab === 'rfq' && (
                <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                  <h4 className="text-sm font-bold text-white">Simulador de Solicitud de Cotización Corporativa (RFQ)</h4>
                  <p className="text-xs text-slate-300">
                    Así es como los ingenieros y gerentes de compras envían especificaciones a tu departamento comercial.
                  </p>

                  {!rfqSubmitted ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        disabled
                        value="Proyecto: Fabricación de 20 Estructuras Tipo Armadura"
                        className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono"
                      />
                      <div className="p-3 rounded bg-slate-900 border border-dashed border-slate-700 text-xs text-slate-400 flex items-center justify-between">
                        <span>Adjunto: Planos_Estructurales_v3.pdf</span>
                        <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      </div>
                      <button
                        onClick={() => setRfqSubmitted(true)}
                        className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
                      >
                        Enviar Cotización de Prueba
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-xs text-cyan-300 text-center space-y-2">
                      <CheckCircle2 className="w-6 h-6 text-cyan-400 mx-auto" />
                      <p className="font-bold">¡Solicitud Recibida Correctamente!</p>
                      <p className="text-[11px] text-slate-300">
                        Se ha generado una notificación automática en tu correo institucional con los datos técnicos adjuntos.
                      </p>
                    </div>
                  )}
                </div>
              )}

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 border-t border-slate-800 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            ¿Quieres un prototipo personalizado con el logo y colores de tu negocio?
          </p>
          <button
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs shadow-lg"
          >
            Quiero Mi Propio Ecosistema Digital
          </button>
        </div>

      </div>
    </div>
  );
};
