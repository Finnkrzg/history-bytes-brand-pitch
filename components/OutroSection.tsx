"use client";

import { motion } from "framer-motion";

export default function OutroSection() {
  // Unsere Hashtags für das Laufband
  const hashtags = [
    "#WriteYourHistory",
    "#DigitalHumanism",
    "#OwnThePast",
    "#ArsenalForTomorrow",
    "#HistoryBytes",
  ];

  // Wir verdoppeln das Array, damit der Endlos-Loop lückenlos funktioniert
  const marqueeItems = [...hashtags, ...hashtags, ...hashtags];

  return (
    <section className="relative min-h-[80vh] w-full bg-black flex flex-col items-center justify-center overflow-hidden py-20">
      
      {/* 1. Das elegante Marquee-Laufband im Hintergrund */}
      <div className="absolute top-1/4 w-full overflow-hidden opacity-30 rotate-[-2deg] select-none pointer-events-none">
        <motion.div
          // Bewegt den Container von 0% auf -50% (da wir die Items verdoppelt haben, ist das exakt ein Loop)
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 40 }} // 40 Sekunden = extrem langsam und edel
          className="flex whitespace-nowrap"
        >
          {marqueeItems.map((item, index) => (
            <span
              key={index}
              className="mx-8 text-6xl md:text-8xl font-black uppercase text-transparent tracking-widest"
              style={{ WebkitTextStroke: "2px #3f3f46" }} // Zink-farbige Konturschrift
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Zweites Laufband, läuft in die andere Richtung für mehr Dynamik */}
      <div className="absolute bottom-1/4 w-full overflow-hidden opacity-20 rotate-[-2deg] select-none pointer-events-none">
        <motion.div
          animate={{ x: ["-50%", "0%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 50 }}
          className="flex whitespace-nowrap"
        >
          {marqueeItems.map((item, index) => (
            <span
              key={index}
              className="mx-8 text-5xl md:text-7xl font-black uppercase text-transparent tracking-widest"
              style={{ WebkitTextStroke: "2px #27272a" }}
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* 2. Der leuchtende CTA (Call to Action) im Vordergrund */}
      <div className="relative z-10 flex flex-col items-center mt-12">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-white mb-12 text-center drop-shadow-lg"
        >
          Bereit für das nächste Kapitel?
        </motion.h2>

        {/* Der Button als fettes interaktives Element */}
        <motion.button
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0px 0px 40px rgba(34, 211, 238, 0.8)" 
          }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative group overflow-hidden bg-cyan-500 text-black font-extrabold text-xl md:text-2xl py-6 px-12 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all"
        >
          <span className="relative z-10 flex items-center gap-3">
            Zukunft gemeinsam bauen
            {/* Kleiner animierter Pfeil im Button */}
            <motion.span 
              animate={{ x: [0, 5, 0] }} 
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </span>
          {/* Ein heller Lichtschimmer, der beim Hovern über den Button huscht */}
          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-[shimmer_1.5s_infinite] z-0"></div>
        </motion.button>
      </div>
    </section>
  );
}