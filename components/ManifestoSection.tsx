"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ManifestoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Trackt das Scrollen EXAKT in dieser langen Sektion
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 60%", "end 80%"]
  });

  const text = "Knowledge Bytes baut den Motor. Wir bauen den Kult. Wir sind nicht hier, um Jahreszahlen abzufragen. Wir bewaffnen eine neue Generation mit den Taktiken von Kaisern, Strategen und Visionären. Geschichte ist unsere DNA. Die Zukunft ist unser Spielfeld.";
  const words = text.split(" ");

  return (
    // Die Sektion ist extra hoch (150vh), damit man viel Platz zum Scrollen hat
    <section ref={containerRef} className="relative h-[150vh] w-full bg-black flex items-center justify-center py-20">
      
      {/* Sticky Container: Bleibt in der Mitte kleben, während man scrollt */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-4 md:px-20 overflow-hidden">
        
        {/* Großer "Brand Building" Hintergrund-Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <h2 className="text-[15vw] font-black text-cyan-500 uppercase whitespace-nowrap">
            The Brand
          </h2>
        </div>

        <p className="text-3xl md:text-5xl lg:text-7xl font-bold leading-tight md:leading-snug max-w-6xl text-center flex flex-wrap justify-center gap-x-3 md:gap-x-6 gap-y-4">
          {words.map((word, i) => {
            // Wir berechnen für jedes Wort einen eigenen "Start" und "End" Punkt in der Scroll-Animation
            const start = i / words.length;
            const end = start + (1 / words.length);
            
            // Das Wort geht von 10% Sichtbarkeit auf 100%
            const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
            // Ein minimaler Blur-Effekt, der beim Scrollen scharf wird
            const filter = useTransform(scrollYProgress, [start, end], ["blur(10px)", "blur(0px)"]);
            
            return (
              <motion.span 
                key={i} 
                style={{ opacity, filter }}
                className={word.includes("Kult.") || word.includes("bewaffnen") || word.includes("Zukunft") ? "text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" : "text-white"}
              >
                {word}
              </motion.span>
            );
          })}
        </p>
      </div>
    </section>
  );
}