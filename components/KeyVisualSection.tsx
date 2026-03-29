"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function KeyVisualSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Wir überwachen das Scrollen EXAKT in dieser Sektion
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"], // Startet, wenn die Sektion ins Bild kommt
  });

  // Hier definieren wir die Tiefenwirkung (Parallax)
  // Der Hintergrund bewegt sich extrem langsam nach unten (von -20% zu 20%)
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  
  // Der Text im Vordergrund bewegt sich leicht nach oben, was den 3D-Effekt verstärkt
  const textY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
    ref={containerRef}
    style={{ position: "relative" }} 
    className="h-[100vh] w-full overflow-hidden bg-black flex items-center justify-center border-y border-zinc-900"
  >
      {/* 1. Die Hintergrund-Ebene (Hier kommt später dein <img> Tag rein) */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 flex items-center justify-center opacity-50"
      >
        {/* Unser stylischer Hologramm-Platzhalter, bis du das echte Bild hast */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0891b2_1px,transparent_1px),linear-gradient(to_bottom,#0891b2_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_40%,transparent_100%)] opacity-30" />
      </motion.div>

      {/* 2. Die Text-Ebene (Vordergrund) */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-4xl px-4 text-center"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 drop-shadow-2xl">
          Jeder schreibt seine <br className="hidden md:block" />
          <span className="text-cyan-400">eigene Geschichte.</span>
        </h2>
        
        <p className="text-xl md:text-3xl text-zinc-300 font-light leading-relaxed drop-shadow-md italic">
          „Wir lehren dich nicht die Vergangenheit, wir geben dir das Arsenal, um deine Zukunft zu bauen.“
        </p>

        {/* Ein digitaler Trennstrich als visuelles Detail */}
        <div className="mt-12 flex justify-center">
           <div className="w-32 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
        </div>
      </motion.div>

      {/* 3. Weiche Schattenränder oben und unten für einen perfekten Übergang */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-20 pointer-events-none"></div>
    </section>
  );
}