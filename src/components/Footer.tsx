import React from 'react';
import { Network, Mail, Phone, MapPin, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenContact: () => void;
  onOpenCalculator: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact, onOpenCalculator }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 p-[1px] flex items-center justify-center shadow-lg shadow-blue-500/20">
                <div className="w-full h-full bg-[#0B0F19] rounded-[11px] flex items-center justify-center">
                  <Network className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                Nexo <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Digital</span>
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Transformamos negocios tradicionales en empresas altamente visibles y respetadas en internet. Construimos la infraestructura digital que genera clientes de forma predecible.
            </p>

            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 text-[11px] font-mono flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>"Tu negocio ya existe. Ahora haz que el mundo lo encuentre."</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Navegación</h4>
            <ul className="space-y-2">
              <li>
                <a href="#problema" className="hover:text-cyan-300 transition-colors">El Problema de Visibilidad</a>
              </li>
              <li>
                <a href="#solucion" className="hover:text-cyan-300 transition-colors">Ecosistemas Digitales</a>
              </li>
              <li>
                <a href="#beneficios" className="hover:text-cyan-300 transition-colors">Beneficios Clave</a>
              </li>
              <li>
                <a href="#proceso" className="hover:text-cyan-300 transition-colors">Proceso en 4 Pasos</a>
              </li>
              <li>
                <a href="#casos" className="hover:text-cyan-300 transition-colors">Casos de Éxito Reales</a>
              </li>
            </ul>
          </div>

          {/* Sectors */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Sectores</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={onOpenContact} className="hover:text-cyan-300 transition-colors text-left">
                  Restaurantes & Gastronomía
                </button>
              </li>
              <li>
                <button onClick={onOpenContact} className="hover:text-cyan-300 transition-colors text-left">
                  Empresas Industriales & B2B
                </button>
              </li>
              <li>
                <button onClick={onOpenContact} className="hover:text-cyan-300 transition-colors text-left">
                  Servicios Técnicos & Mantenimiento
                </button>
              </li>
              <li>
                <button onClick={onOpenContact} className="hover:text-cyan-300 transition-colors text-left">
                  Profesionales Independientes
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Tools */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Contacto</h4>
            <div className="space-y-2 text-slate-300">
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>hola@nexodigital.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>+506 800-NEXO-DIGITAL</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>Atención a Nivel Latinoamérica</span>
              </p>
            </div>

            <button
              onClick={onOpenCalculator}
              className="mt-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              <span>Test de Diagnóstico Gratis</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Nexo Digital Inc. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400">Privacidad</a>
            <a href="#" className="hover:text-slate-400">Términos de Servicio</a>
            <a href="#" className="hover:text-slate-400">Configuración de Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
