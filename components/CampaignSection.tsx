"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CampaignSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Extreme 3D-Scroll-Effekte
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [20, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const yText = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} style={{ position: "relative", perspective: "1500px" }} className="min-h-[150vh] w-full bg-black py-32 flex flex-col items-center">
      
      <div className="text-center mb-20 z-10 px-4">
        <h2 className="text-cyan-500 font-mono tracking-[0.3em] uppercase text-sm mb-4">Phase 01: Real World Invasion</h2>
        <h3 className="text-4xl md:text-6xl font-black text-white">Guerrilla Marketing.</h3>
        <p className="mt-6 text-zinc-400 max-w-2xl mx-auto text-lg">
          Wir bewerben keine Features. Wir kapern den öffentlichen Raum mit strategischen, provokanten Botschaften, die zum Nachdenken zwingen.
        </p>
      </div>

      {/* Das 3D-animierte Billboard (Bild) */}
      <motion.div 
        style={{ scale, rotateX, opacity }}
        className="relative w-[90%] md:w-[70%] h-[50vh] md:h-[70vh] rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(34,211,238,0.2)] border border-zinc-800"
      >
        {/* Placeholder-Bild einer Großstadt von Unsplash */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2560&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-black/60"></div> {/* Dunkler Overlay für Lesbarkeit */}

        {/* Die gefakte Plakatwand IN dem Bild */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] md:w-[60%] border-4 border-cyan-500 bg-black/80 backdrop-blur-md p-8 md:p-12 transform -skew-y-3">
          <p className="text-cyan-400 font-mono text-sm md:text-lg mb-2">Location: Silicon Valley, Highway 101</p>
          <h4 className="text-3xl md:text-5xl font-black text-white leading-tight">
            "Sun Tzu hätte in uns investiert."
          </h4>
          <p className="mt-8 text-white/50 text-sm md:text-base font-bold uppercase tracking-widest">
            History Bytes / Download the Arsenal
          </p>
        </div>
      </motion.div>

      {/* Fliegender Text im Vordergrund für maximale Tiefe */}
      <motion.div style={{ y: yText }} className="relative z-20 mt-20 text-center px-4">
         <p className="text-2xl md:text-4xl text-white font-serif italic drop-shadow-2xl">
           "Kreiere keine Kampagne. Kreiere ein Statement."
         </p>
      </motion.div>

    </section>
  );
}