"use client";

import { useEffect, useRef } from "react";
import { motion, Variants, useMotionValue, useTransform } from "framer-motion";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // MotionValues für die Maus
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // 1. 3D Tilt-Berechnung für den gesamten Text-Block
  const rotateX = useTransform(mouseY, [0, 1000], [10, -10]); 
  const rotateY = useTransform(mouseX, [0, 1500], [-10, 10]); 

  // 2. Maus-Schatten-Effekt
  const shadowX = useTransform(mouseX, [0, 1500], [-50, 50]);
  const shadowY = useTransform(mouseY, [0, 1000], [-30, 30]);

  const slogan = "Own the Past. Write the Future.";
  const letters = Array.from(slogan);

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: 0.8 },
    },
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", damping: 10, stiffness: 200 },
    },
    hidden: { opacity: 0, y: 50, scale: 0.5 },
  };

  return (
    <section 
      ref={containerRef}
      style={{ perspective: "1000px" }}
      className="h-screen w-full bg-black flex flex-col items-center justify-center text-white overflow-hidden relative"
    >
      <motion.div
        style={{
          x: shadowX,
          y: shadowY,
        }}
        className="absolute w-[400px] h-[400px] bg-cyan-600/30 blur-[150px] rounded-full z-0 pointer-events-none"
      />

      <div className="z-10 text-center relative px-4">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-cyan-400 font-mono tracking-widest uppercase text-xs md:text-sm mb-6 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
        >
          Brand Vision Proposal for History Bytes
        </motion.p>

        <motion.div
          style={{
            rotateX: rotateX,
            rotateY: rotateY,
          }}
          className="flex flex-wrap justify-center text-5xl md:text-7xl font-black tracking-tighter max-w-6xl mx-auto will-change-transform"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {letters.map((letter, index) => (
            <motion.span 
              key={index} 
              variants={child}
              className="relative inline-block text-white"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
          
          <motion.span
            animate={{ 
              opacity: [0, 1, 0],
              scale: [1, 1.2, 1],
              boxShadow: ["0 0 0px #22d3ee", "0 0 15px #22d3ee", "0 0 0px #22d3ee"]
            }}
            transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
            className="ml-2 w-1 md:w-3 bg-cyan-400 inline-block h-[0.9em] relative top-[0.1em] rounded-sm"
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center z-10"
      >
        <p className="text-zinc-600 text-xs uppercase tracking-widest mb-3">
          Explore the Arsenal
        </p>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-zinc-700 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-1 bg-cyan-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}