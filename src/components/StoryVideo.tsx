import React from "react";

export const StoryVideo = () => {
  return (
    <section className="relative py-16 bg-[#0B0F19] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent" />

      <div className="relative max-w-5xl mx-auto px-6">
        <div className="text-center mb-8">
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold">
            Nuestra visión
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">
            De negocio tradicional
            <span className="text-cyan-400"> a negocio digital</span>
          </h2>
        </div>

        <div className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl shadow-cyan-500/10">
          <video controls playsInline className="w-full">
            <source src="/videos/nexo-story.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
};
