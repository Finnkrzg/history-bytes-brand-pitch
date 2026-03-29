"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

// Definieren, wie ein Partikel aussieht
interface Particle {
  size: number;
  initialX: number;
  initialY: number;
  duration: number;
  delay: number;
}

export default function ParticleBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // State für unsere Partikel
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // 1. Partikel werden NUR im Browser generiert (verhindert den roten Error!)
    const generatedParticles = Array.from({ length: 50 }).map(() => ({
      size: Math.random() * 3 + 1,
      initialX: Math.random() * 100,
      initialY: Math.random() * 100,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(generatedParticles);

    // 2. Maus-Tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const moveX = useTransform(mouseX, [0, 1500], [15, -15]);
  const moveY = useTransform(mouseY, [0, 1000], [15, -15]);

  // Verhindert das Rendern, bevor die Partikel fertig sind
  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          style={{
            x: moveX,
            y: moveY,
            left: `${p.initialX}%`,
            top: `${p.initialY}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          className="absolute rounded-full bg-cyan-500/20"
          animate={{
            y: ["0%", "20%", "0%"],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}