"use client";

import { motion, Variants } from "framer-motion";

export default function WhySection() {
  // Wir zerlegen den Satz in einzelne Wörter für den Einflug-Effekt
  const sentence = "Geschichte ist kein Ballast. Es ist dein Arsenal.";
  const words = sentence.split(" ");

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const wordAnimation: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
  };

  return (
    <section className="min-h-screen w-full bg-black text-white flex flex-col items-center justify-center py-24 px-4 relative">
      {/* Eine ganz feine Linie zur optischen Trennung von der Hero-Section */}
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>

      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        
        {/* Links: Die "Alte Geschichte" (Statisch, ausgeblichen, traditionell) */}
        <div className="space-y-4 text-center md:text-left">
          <h2 className="text-2xl text-zinc-500 font-serif italic">Die alte Welt</h2>
          <p className="text-zinc-600 leading-relaxed text-lg">
            Staubige Daten. Endlose Jahreszahlen. Ein passives Archiv, das uns nur sagt, was war, aber nicht, was sein könnte.
          </p>
        </div>

        {/* Rechts: "History Bytes" (Dynamisch, leuchtend, modern) */}
        <motion.div 
          className="space-y-4 text-center md:text-left relative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }} // Löst erst aus, wenn 50% sichtbar sind
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Der digitale Glow-Effekt im Hintergrund */}
          <div className="absolute -inset-4 bg-blue-600/20 blur-3xl rounded-full z-0"></div>
          
          <h2 className="text-3xl md:text-4xl text-blue-400 font-bold tracking-wide relative z-10 drop-shadow-[0_0_15px_rgba(59,130,246,0.4)]">
            History Bytes
          </h2>
          <p className="text-zinc-200 leading-relaxed text-lg relative z-10">
            Wir extrahieren Muster, Taktiken und Strategien aus Jahrtausenden der Menschheitsgeschichte für deine Entscheidungen von morgen.
          </p>
        </motion.div>
      </div>

      {/* Das Core-Statement als fliegendes Text-Arsenal */}
      <motion.div 
        className="mt-32 md:mt-48 flex flex-wrap justify-center text-3xl md:text-5xl font-extrabold text-center max-w-4xl"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }} 
      >
        {words.map((word, index) => (
          <motion.span 
            key={index} 
            variants={wordAnimation}
            // Wir färben das Wort "Arsenal" besonders ein, um den Kern der Message zu betonen
            className={`mr-3 md:mr-4 mb-2 ${word.includes('Arsenal') ? 'text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]' : 'text-white'}`}
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}