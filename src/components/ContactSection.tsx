import React, { useState } from 'react';
import {
  Send,
  Building2,
  Utensils,
  Wrench,
  UserCheck,
  Globe,
  CheckSquare,
  Mail,
  Phone,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { BusinessType, LeadFormData } from '../types';
import { submitLead } from '../services/leadService';

interface ContactSectionProps {
  onSuccessSubmitted: (lead: LeadFormData) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onSuccessSubmitted }) => {
  const [formData, setFormData] = useState<LeadFormData>({
    fullName: '',
    companyName: '',
    businessType: 'restaurante',
    hasWebsite: 'no',
    needs: ['Aparecer en Google Maps & Búsquedas', 'Imagen Profesional de Marca'],
    businessDescription: '',
    desiredOutcome: '',
    email: '',
    phone: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const businessTypeOptions: { id: BusinessType; label: string; icon: React.ReactNode }[] = [
    { id: 'restaurante', label: 'Restaurante / Bar / Café', icon: <Utensils className="w-4 h-4" /> },
    { id: 'industria', label: 'Industria / Fabricación', icon: <Building2 className="w-4 h-4" /> },
    { id: 'servicios', label: 'Servicios Técnicos / Mantenimiento', icon: <Wrench className="w-4 h-4" /> },
    { id: 'profesional', label: 'Profesional Independiente', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'otro', label: 'Otro Comercio / Negocio', icon: <Globe className="w-4 h-4" /> },
  ];

  const improvementNeeds = [
    'Aparecer en Google Maps & Búsquedas',
    'Vitrina Digital de Productos / Servicios',
    'Recibir Solicitudes, Pedidos o Cotizaciones Online',
    'Catálogo / Menú / Portafolio Digital',
    'Imagen Profesional de Marca',
    'Rediseño de Sitio Web Existente',
  ];

  const handleNeedToggle = (need: string) => {
    setFormData((prev) => {
      const exists = prev.needs.includes(need);
      return {
        ...prev,
        needs: exists ? prev.needs.filter((n) => n !== need) : [...prev.needs, need],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName.trim() || !formData.companyName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMsg('Por favor completa los campos requeridos (*).');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitLead(formData);
      setIsSubmitting(false);
      onSuccessSubmitted(formData);
    } catch (err) {
      setIsSubmitting(false);
      setErrorMsg('Ocurrió un error al enviar la solicitud. Intenta nuevamente.');
    }
  };

  return (
    <section id="contacto" className="py-14 sm:py-16 md:py-24 bg-slate-950 relative border-t border-slate-900">
      {/* Background illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Evaluación Gratuita Sin Compromiso</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Digitaliza tu negocio.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
              Solicita tu evaluación hoy.
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Analizaremos la presencia actual de tu negocio en Google y te prepararemos una propuesta clara adaptada a tu sector.
          </p>
        </div>

        {/* Form Container */}
        <div className="rounded-3xl bg-slate-900/95 border border-slate-800 p-6 sm:p-10 shadow-2xl relative">
          
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {errorMsg && (
              <div className="p-4 rounded-xl bg-red-950/80 border border-red-800/80 text-xs text-red-300 flex items-center gap-2 font-medium">
                <ShieldCheck className="w-4 h-4 text-red-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Step 1: Basic Company Data */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                1. Datos de tu Negocio
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Roberto Benítez"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Empresa / Nombre del Negocio *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Restaurante Don Mario o Taller Metalmecánico Ramos"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-500 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Business Category */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                2. Tipo de Negocio
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {businessTypeOptions.map((opt) => {
                  const isSelected = formData.businessType === opt.id;
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setFormData({ ...formData, businessType: opt.id })}
                      className={`p-3.5 rounded-xl text-left border text-xs font-medium transition-all flex items-center gap-3 ${
                        isSelected
                          ? 'bg-blue-950/60 border-cyan-400 text-white shadow-md'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-400'}`}>
                        {opt.icon}
                      </div>
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-1">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Cuéntanos a qué se dedica tu negocio <span className="text-slate-500 font-normal">(opcional)</span>
                </label>
                <input
                  type="text"
                  placeholder="Ej. Venta de golosinas, ropa, fabricación de estructuras, servicios profesionales..."
                  value={formData.businessDescription}
                  onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-500 outline-none transition-all"
                />
              </div>
            </div>

            {/* Step 3: Current Digital Status */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                3. ¿Actualmente tienes página web oficial?
              </h3>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, hasWebsite: 'no' })}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-2 ${
                    formData.hasWebsite === 'no'
                      ? 'bg-blue-950/80 border-cyan-400 text-white shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <span>No tengo página web (Solo redes o local físico)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, hasWebsite: 'si' })}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-semibold border transition-all flex items-center justify-center gap-2 ${
                    formData.hasWebsite === 'si'
                      ? 'bg-blue-950/80 border-cyan-400 text-white shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <span>Sí tengo, pero quiero rediseñarla / mejorarla</span>
                </button>
              </div>
            </div>

            {/* Step 4: What needs improvement */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                4. ¿Qué te gustaría lograr con tu presencia digital? (Selecciona una o más)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {improvementNeeds.map((need, idx) => {
                  const checked = formData.needs.includes(need);
                  return (
                    <div
                      key={idx}
                      onClick={() => handleNeedToggle(need)}
                      className={`cursor-pointer p-3 rounded-xl border text-xs font-medium transition-all flex items-center justify-between ${
                        checked
                          ? 'bg-cyan-950/50 border-cyan-500/60 text-cyan-200'
                          : 'bg-slate-950 border-slate-800/80 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <span>{need}</span>
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${checked ? 'bg-cyan-500 border-cyan-400 text-slate-950 font-bold' : 'border-slate-700'}`}>
                        {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-1">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                  Cuéntanos qué necesitas o qué te gustaría lograr <span className="text-slate-500 font-normal">(opcional)</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Ej. Quiero que mis clientes conozcan mis productos sin venir al local, me indiquen lo que necesitan y poder prepararles una cotización."
                  value={formData.desiredOutcome}
                  onChange={(e) => setFormData({ ...formData, desiredOutcome: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-500 outline-none transition-all resize-none"
                />
              </div>
            </div>

            {/* Step 5: Contact Info & Message */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                5. ¿Cómo prefieres que te contactemos y te enviemos la propuesta?
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="contacto@tunegocio.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-cyan-400" />
                    WhatsApp / Teléfono *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+506 8888-8888 / +52 55..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-800/40 text-xs text-slate-300 leading-relaxed">
                Primero conversaremos contigo para entender mejor lo que necesitas. Con esa información prepararemos una propuesta y presupuesto acordes a tu proyecto.
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-base shadow-xl shadow-blue-600/30 hover:scale-[1.01] transition-all flex items-center justify-center gap-2.5 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Generando Evaluación...</span>
                  </>
                ) : (
                  <>
                    <span>Solicitar Evaluación Gratuita</span>
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-4 mt-4 text-[11px] text-slate-400 font-medium">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  Información 100% confidencial
                </span>
                <span>•</span>
                <span>Respuesta en menos de 24 horas</span>
              </div>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
};
