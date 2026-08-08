import React, { useState } from 'react';
import { Calculator, CheckCircle2, ArrowRight, RotateCcw, AlertCircle, Sparkles } from 'lucide-react';
import { CALCULATOR_QUESTIONS } from '../data/content';

interface CalculatorSectionProps {
  onOpenContact: () => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({ onOpenContact }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectOption = (score: number) => {
    const nextAnswers = [...answers, score];
    setAnswers(nextAnswers);

    if (currentQIndex < CALCULATOR_QUESTIONS.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentQIndex(0);
    setAnswers([]);
    setIsCompleted(false);
  };

  const totalScore = answers.reduce((acc, curr) => acc + curr, 0);
  const maxScore = CALCULATOR_QUESTIONS.length * 3;
  const scorePercentage = Math.round((totalScore / maxScore) * 100);

  let diagnosisTitle = '';
  let diagnosisDesc = '';
  let diagnosisColor = '';

  if (scorePercentage >= 80) {
    diagnosisTitle = 'Presencia Digital Avanzada';
    diagnosisDesc = 'Tu negocio cuenta con una buena base digital. Con Nexo Digital podemos optimizar la conversión automatizada e integrar un cotizador o menú QR de alto impacto para superar a tus competidores.';
    diagnosisColor = 'text-emerald-400 border-emerald-500/40 bg-emerald-950/40';
  } else if (scorePercentage >= 40) {
    diagnosisTitle = 'Presencia Digital Informal (Alto Riesgo de Pérdida)';
    diagnosisDesc = 'Dependes principalmente de redes sociales o contactos directos. Los clientes exigentes o turistas que buscan en Google Maps o necesitan cotizaciones rápidas están eligiendo a tu competencia.';
    diagnosisColor = 'text-amber-400 border-amber-500/40 bg-amber-950/40';
  } else {
    diagnosisTitle = 'Negocio Invisible en Internet (Crítico)';
    diagnosisDesc = 'Tu negocio es invisible para más del 80% de los compradores modernos que buscan soluciones en Google antes de tomar decisiones. Estás dejando sobre la mesa decenas de clientes todos los meses.';
    diagnosisColor = 'text-red-400 border-red-500/40 bg-red-950/40';
  }

  return (
    <section id="calculadora" className="py-14 sm:py-16 md:py-20 bg-[#0B0F19] relative border-t border-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl relative">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Test de Diagnóstico Digital Express</h3>
                <p className="text-xs text-slate-400">Evalúa el nivel de visibilidad de tu negocio en 60 segundos</p>
              </div>
            </div>

            {!isCompleted && (
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-800 text-cyan-300">
                Paso {currentQIndex + 1} de {CALCULATOR_QUESTIONS.length}
              </span>
            )}
          </div>

          {!isCompleted ? (
            <div>
              <h4 className="text-lg font-bold text-slate-100 mb-6">
                {CALCULATOR_QUESTIONS[currentQIndex].question}
              </h4>

              <div className="space-y-3 mb-8">
                {CALCULATOR_QUESTIONS[currentQIndex].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(opt.score)}
                    className="w-full text-left p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/60 hover:bg-slate-900 text-sm text-slate-200 hover:text-white transition-all duration-200 flex items-center justify-between group"
                  >
                    <span>{opt.text}</span>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${((currentQIndex + 1) / CALCULATOR_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in">
              <div className="flex flex-col items-center text-center">
                
                {/* Score badge */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-slate-950 border-4 border-cyan-500 flex flex-col items-center justify-center text-white">
                    <span className="text-3xl font-extrabold font-mono text-cyan-300">{scorePercentage}%</span>
                    <span className="text-[10px] text-slate-400 font-mono">ÍNDICE</span>
                  </div>
                </div>

                <span className={`px-4 py-1.5 rounded-full text-xs font-bold border mb-4 ${diagnosisColor}`}>
                  {diagnosisTitle}
                </span>

                <p className="text-sm text-slate-300 max-w-xl leading-relaxed mb-8">
                  {diagnosisDesc}
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
                  <button
                    onClick={onOpenContact}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-cyan-200" />
                    <span>Solicitar Plan de Solución Gratuito</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Repetir Test</span>
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
