import React from 'react';
import { CheckCircle2, X, Sparkles, MessageSquare, ArrowRight, ShieldCheck, Mail, Phone } from 'lucide-react';
import { LeadFormData } from '../types';

interface AssessmentModalProps {
  isOpen: boolean;
  lead: LeadFormData | null;
  onClose: () => void;
}

export const AssessmentModal: React.FC<AssessmentModalProps> = ({ isOpen, lead, onClose }) => {
  if (!isOpen || !lead) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden">
        
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-slate-950 flex items-center justify-center mb-6 shadow-xl shadow-cyan-500/20">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800 mb-3">
            ¡SOLICITUD RECIBIDA CON ÉXITO!
          </span>

          <h3 className="text-2xl font-extrabold text-white mb-2">
            ¡Gracias, {lead.fullName}!
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
            Hemos registrado la información de <strong className="text-white">{lead.companyName}</strong>. Revisaremos lo que necesitas y te contactaremos para afinar el alcance antes de preparar la propuesta.
          </p>

          {/* Details recap card */}
          <div className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-left text-xs space-y-2 mb-6">
            <div className="flex justify-between border-b border-slate-900 pb-2">
              <span className="text-slate-400">Tipo de Negocio:</span>
              <span className="font-semibold text-cyan-300 capitalize">{lead.businessType}</span>
            </div>
            <div className="flex justify-between border-b border-slate-900 pb-2">
              <span className="text-slate-400">Estado de Sitio Web:</span>
              <span className="font-semibold text-slate-200">
                {lead.hasWebsite === 'si' ? 'Requiere Rediseño/Mejora' : 'Creación Desde Cero'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Canal de Contacto:</span>
              <span className="font-semibold text-slate-200">{lead.email}</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-800/50 text-xs text-cyan-300 mb-6 flex items-center gap-2 text-left">
            <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
            <span>
              Te contactaremos por WhatsApp o correo para conversar sobre tu necesidad y, con ese feedback, preparar una propuesta y presupuesto acordes a tu proyecto.
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm shadow-lg hover:scale-[1.02] transition-all"
          >
            Entendido, Volver a la Página
          </button>

        </div>

      </div>
    </div>
  );
};
