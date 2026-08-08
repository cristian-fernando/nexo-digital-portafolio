import React, { useEffect, useRef } from 'react';
import { Film, X } from 'lucide-react';

interface StoryVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StoryVideoModal: React.FC<StoryVideoModalProps> = ({ isOpen, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const closeModal = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/90 p-3 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-video-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#080D18] shadow-2xl shadow-cyan-500/20">
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
              <Film className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-400">
                Nexo Digital
              </p>
              <h2 id="story-video-title" className="truncate text-sm font-bold text-white sm:text-base">
                Una transformación en 10 segundos
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={closeModal}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-cyan-500/60 hover:text-white"
            aria-label="Cerrar video"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="bg-black">
          <video
            ref={videoRef}
            className="aspect-video w-full bg-black object-contain"
            controls
            autoPlay
            playsInline
            preload="metadata"
          >
            <source src="/videos/nexo-story.mp4" type="video/mp4" />
            Tu navegador no puede reproducir este video.
          </video>
        </div>

        <div className="flex flex-col gap-2 px-4 py-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <span>Del negocio físico a una presencia digital que genera oportunidades.</span>
          <span className="text-slate-500">Presiona Esc o toca fuera para cerrar.</span>
        </div>
      </div>
    </div>
  );
};
