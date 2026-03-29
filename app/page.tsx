"use client";

import { useEffect, useState } from "react";
import { 
  motion, 
  useScroll, 
  useTransform, 
  useSpring, 
  useMotionTemplate, 
  useMotionValue 
} from "framer-motion";

// ==========================================
// HIGH-END SVG ICONS
// ==========================================
const IconVoice = () => (
  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-yellow-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
  </svg>
);

const IconEye = () => (
  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-yellow-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  </svg>
);

const IconFire = () => (
  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-yellow-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.866 8.21 8.21 0 0 0 3 2.48Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
  </svg>
);

const IconChart = () => (
  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-yellow-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
  </svg>
);

export default function PitchDeck() {
  const [isMounted, setIsMounted] = useState(false);

  // Maus-Tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothMouseY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  const { scrollYProgress } = useScroll();

  const heroX = useTransform(smoothMouseX, [0, 2000], [-100, 100]);
  const heroY = useTransform(smoothMouseY, [0, 1000], [-50, 50]);
  
  const maskImage = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`;
  
  const cardRotateX = useTransform(smoothMouseY, [0, 1000], [15, -15]);
  const cardRotateY = useTransform(smoothMouseX, [0, 2000], [-15, 15]);
  const cardGlare = useMotionTemplate`radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(234, 179, 8, 0.15), transparent 40%)`;

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!isMounted) return <div className="min-h-screen bg-black" />;

  return (
    <main className="bg-black min-h-screen text-white selection:bg-yellow-500 selection:text-black overflow-x-hidden font-sans">
      
      {/* =========================================
          1. THE HERO
          ========================================= */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black">
        <motion.div
          style={{ x: heroX, y: heroY }}
          className="absolute w-[60vw] h-[60vw] bg-yellow-500/10 blur-[120px] rounded-full z-0 pointer-events-none"
        />
        <div className="z-10 text-center px-4 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <p className="text-yellow-500 font-mono tracking-[0.3em] uppercase text-xs md:text-sm mb-6 drop-shadow-md">
              Brand Identity Proposal
            </p>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 leading-tight text-white">
              Das Produkt steht. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-600">
                Lass uns den Kult bauen.
              </span>
            </h1>
            <p className="text-zinc-400 text-lg md:text-2xl font-light max-w-3xl mx-auto mt-6">
              Die App ist brillant. Die 4,99 € Strategie ist der perfekte Hebel. Lass uns nun gemeinsam dafür sorgen, dass niemand an "Wissen" denkt, ohne History Bytes im Kopf zu haben.
            </p>
          </motion.div>
        </div>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-10 text-zinc-600 font-mono text-sm uppercase tracking-widest z-10">
          Scroll to uncover
        </motion.div>
      </section>

      {/* =========================================
          2. THE X-RAY EFFECT
          ========================================= */}
      <section className="relative h-screen w-full bg-zinc-950 flex flex-col items-center justify-center cursor-crosshair">
        {/* Weicher Übergang nach oben */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black to-transparent z-20 pointer-events-none" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center z-0">
          <h2 className="text-5xl md:text-7xl font-bold text-zinc-800 mb-8">Was das Produkt ist.</h2>
          <p className="text-xl md:text-3xl text-zinc-800 font-serif italic max-w-4xl leading-relaxed">
            "Eine exzellente Lern-App, die historisches Wissen durch interaktive Lektionen und kluge Gamification vermittelt."
          </p>
          <p className="mt-12 text-zinc-800/50 font-mono uppercase tracking-widest text-sm animate-pulse">Röntgenblick: Fahre mit der Maus über den Text</p>
        </div>

        <motion.div
          className="absolute inset-0 z-10 bg-zinc-950 flex flex-col items-center justify-center px-4 text-center pointer-events-none"
          style={{ WebkitMaskImage: maskImage, maskImage: maskImage }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-900/10 via-black to-black opacity-80 z-[-1]" />
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 drop-shadow-[0_0_20px_rgba(234,179,8,0.3)]">
            Was die Marke verkauft.
          </h2>
          <p className="text-xl md:text-3xl text-yellow-50 font-bold max-w-4xl leading-relaxed">
            "Dein täglicher mentaler Wettbewerbsvorteil. Ein Lifestyle-Tool, das dir das strategische Rüstzeug der größten Denker der Geschichte für deinen Alltag gibt."
          </p>
        </motion.div>
      </section>

      {/* =========================================
          3. BRAND DNA
          ========================================= */}
      <section className="py-32 px-4 bg-gradient-to-b from-zinc-950 via-black to-black relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h3 className="text-yellow-500 font-mono tracking-widest uppercase text-sm mb-4">The Brand DNA</h3>
            <h2 className="text-4xl md:text-6xl font-black text-white">Das Top-of-Mind Prinzip.</h2>
            <p className="mt-6 text-zinc-400 max-w-2xl mx-auto text-lg">
              Um im Alltag unersetzlich zu werden, braucht History Bytes eine unverkennbare Handschrift. Wir wecken auf, fallen auf und bleiben im Kopf.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 80, scale: 0.9 }} 
              whileInView={{ opacity: 1, y: 0, scale: 1 }} 
              viewport={{ once: true, margin: "-100px" }} 
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }} 
              className="bg-zinc-950 border border-yellow-500/20 rounded-3xl p-10 relative overflow-hidden group hover:border-yellow-500 transition-colors duration-500 shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="mb-6 relative z-10"><IconVoice /></div>
              <h4 className="text-zinc-500 font-mono text-sm uppercase tracking-widest mb-2 relative z-10">Brand Pillar 01</h4>
              <h3 className="text-3xl font-black text-white mb-2 relative z-10">Tone of Voice</h3>
              <p className="text-yellow-400 font-bold mb-6 relative z-10">Direkt. Provokant. Macher.</p>
              <p className="text-zinc-400 leading-relaxed relative z-10">Wir sprechen nicht wie ein Lexikon, sondern wie ein Mentor. Wir transformieren historische Fakten in anwendbare Mindsets. Die App lehrt – die Marke motiviert.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 80, scale: 0.9 }} 
              whileInView={{ opacity: 1, y: 0, scale: 1 }} 
              viewport={{ once: true, margin: "-100px" }} 
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.3 }} 
              className="bg-zinc-950 border border-yellow-500/20 rounded-3xl p-10 relative overflow-hidden group hover:border-yellow-500 transition-colors duration-500 shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="mb-6 relative z-10"><IconEye /></div>
              <h4 className="text-zinc-500 font-mono text-sm uppercase tracking-widest mb-2 relative z-10">Brand Pillar 02</h4>
              <h3 className="text-3xl font-black text-white mb-2 relative z-10">Visual Identity</h3>
              <p className="text-yellow-400 font-bold mb-6 relative z-10">Tiefschwarz & Warn-Gelb.</p>
              <p className="text-zinc-400 leading-relaxed relative z-10">Keine staubigen Pergament-Farben. Wir nutzen extremen Kontrast. Das History Bytes Gelb brennt sich ins Auge. Es steht für Energie, Erleuchtung und radikale Aufmerksamkeit im Newsfeed.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 80, scale: 0.9 }} 
              whileInView={{ opacity: 1, y: 0, scale: 1 }} 
              viewport={{ once: true, margin: "-100px" }} 
              transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.5 }} 
              className="bg-zinc-950 border border-yellow-500/20 rounded-3xl p-10 relative overflow-hidden group hover:border-yellow-500 transition-colors duration-500 shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="mb-6 relative z-10"><IconFire /></div>
              <h4 className="text-zinc-500 font-mono text-sm uppercase tracking-widest mb-2 relative z-10">Brand Pillar 03</h4>
              <h3 className="text-3xl font-black text-white mb-2 relative z-10">Emotional Core</h3>
              <p className="text-yellow-400 font-bold mb-6 relative z-10">Main Character Energy.</p>
              <p className="text-zinc-400 leading-relaxed relative z-10">Wer History Bytes nutzt, arbeitet an sich selbst. Die Marke gibt dem User das Gefühl, klüger, überlegener und fokussierter zu sein als der Rest. Wir verkaufen Selbstbewusstsein.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          4. POSITIONING
          ========================================= */}
      <section className="relative py-40 px-4 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 z-10">
            <h3 className="text-yellow-500 font-mono tracking-widest uppercase text-sm">Die Value Gleichung</h3>
            <h2 className="text-4xl md:text-6xl font-black leading-tight">Starkes Modell. <br /> Gemeinsame Skalierung.</h2>
            <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
              <p>Mit <strong className="text-yellow-400">4,99 €</strong> steht bereits der perfekte psychologische Preispunkt. Das Fundament für den Massenmarkt ist gelegt.</p>
              <p className="text-white text-xl font-bold border-l-4 border-yellow-500 pl-6 bg-yellow-500/5 py-4 pr-4 rounded-r-lg">
                Lass uns die Marke jetzt gemeinsam so aufladen, dass dieser Preis für den User wie ein absoluter Diebstahl wirkt.
              </p>
              <p>Wenn wir History Bytes emotional auf eine Stufe mit Spotify oder dem Gym-Abo heben, diskutiert niemand über 4,99 €. Wir machen es zur automatischen, täglichen Gewohnheit.</p>
            </div>
          </div>

          <div className="relative h-[600px] perspective-[2000px]">
            <motion.div
              style={{ rotateX: cardRotateX, rotateY: cardRotateY }}
              className="w-full h-full bg-zinc-950 border border-zinc-800 rounded-3xl p-10 flex flex-col justify-between overflow-hidden shadow-2xl relative group"
            >
              <motion.div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: cardGlare }} />
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center mb-8 border border-yellow-500/30 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                  <IconChart />
                </div>
                <h4 className="text-3xl font-black text-white mb-2">Wahrgenommener Wert</h4>
                <p className="text-yellow-400 font-mono text-sm mb-8">Brand Perception vs. Cost</p>
              </div>
              
              <div className="relative z-10 space-y-4">
                <div className="bg-black/80 p-5 rounded-xl border border-zinc-800 flex justify-between items-center transition-colors">
                  <div>
                    <p className="text-sm text-white font-bold mb-1">Produktwert (Die App)</p>
                    <p className="text-xs text-zinc-500">Wissen & interaktives Lernen</p>
                  </div>
                  <div className="text-yellow-600 font-mono text-xs">Exzellent</div>
                </div>
                <div className="bg-gradient-to-r from-yellow-900/20 to-black p-5 rounded-xl border border-yellow-500/50 shadow-[0_0_20px_rgba(234,179,8,0.1)] flex justify-between items-center">
                  <div>
                    <p className="text-sm text-white font-bold mb-1">Markenwert (Das Gefühl)</p>
                    <p className="text-xs text-yellow-200/70">Status, Fokus, mentaler Vorsprung</p>
                  </div>
                  <div className="text-yellow-400 font-mono text-xs">+ Premium Aura</div>
                </div>
                <div className="bg-yellow-500 p-5 rounded-xl shadow-[0_0_20px_rgba(234,179,8,0.3)] flex justify-between items-center mt-8">
                  <div>
                    <p className="text-sm text-black font-black mb-1">Entscheidung des Users</p>
                  </div>
                  <div className="bg-black text-yellow-500 px-3 py-1 rounded font-bold text-xs">4,99 € = Shut up and take my money</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          5. ROADMAP
          ========================================= */}
      <section className="bg-gradient-to-b from-black to-zinc-950 py-32 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-32">
            <h3 className="text-yellow-500 font-mono tracking-widest uppercase text-sm mb-4">The Execution</h3>
            <h2 className="text-4xl md:text-6xl font-black text-white">Der Brand-Rollout.</h2>
          </div>

          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, y: 150, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
              className="sticky top-[10vh] pt-8 pb-12 z-10"
            >
              <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-10 md:p-16 shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
                <span className="text-8xl font-black text-black absolute top-4 right-8">01</span>
                <h3 className="text-yellow-500 font-mono uppercase tracking-widest mb-4">Phase 1: Attention</h3>
                <h4 className="text-3xl md:text-5xl font-bold text-white mb-6">Viral Hooks & Reichweite.</h4>
                <p className="text-xl text-zinc-400 leading-relaxed">
                  Wir bringen das gelb-schwarze Design auf TikTok und Insta Reels. Kurzvideos, die demonstrieren, wie historische Strategien Alltagsprobleme lösen. Das Ziel: Die Zielgruppe mit einem massiven "Aha"-Effekt abholen, bevor sie überhaupt wissen, dass wir eine App sind.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 150, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
              className="sticky top-[15vh] pt-8 pb-12 z-20"
            >
              <div className="bg-black border border-zinc-700 rounded-3xl p-10 md:p-16 shadow-[0_-10px_40px_rgba(0,0,0,0.9)]">
                <span className="text-8xl font-black text-zinc-900 absolute top-4 right-8">02</span>
                <h3 className="text-yellow-400 font-mono uppercase tracking-widest mb-4">Phase 2: Authority</h3>
                <h4 className="text-3xl md:text-5xl font-bold text-white mb-6">Der Kult-Faktor.</h4>
                <p className="text-xl text-zinc-300 leading-relaxed">
                  History Bytes wird als Lifestyle positioniert. Wir erzeugen ein "Us vs. Them" Gefühl: Wer die App nutzt, rüstet sich für den Erfolg. Der Rest bleibt Durchschnitt. Die Brand wird auf Social Media zum Statussymbol für intellektuellen Ehrgeiz.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 150, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 80, damping: 20 }}
              className="sticky top-[20vh] pt-8 pb-12 z-30"
            >
              <div className="bg-gradient-to-br from-yellow-950/40 to-black border border-yellow-800/50 rounded-3xl p-10 md:p-16 shadow-[0_-20px_50px_rgba(0,0,0,1)]">
                <span className="text-8xl font-black text-yellow-900/20 absolute top-4 right-8">03</span>
                <h3 className="text-yellow-300 font-mono uppercase tracking-widest mb-4">Phase 3: Conversion</h3>
                <h4 className="text-3xl md:text-5xl font-bold text-white mb-6">Massen-Skalierung.</h4>
                <p className="text-xl text-yellow-50 leading-relaxed">
                  Wenn die Brand-Lust maximal ist, holen wir sie in das 4,99€ Abo. Der Funnel ist optimiert. Der Preis ist eine geringe Hürde. Sie laden sich dein geniales Produkt herunter, weil unsere Marke das Verlangen danach unausweichlich gemacht hat.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          6. THE OUTRO (Collaborative Deal-Closer)
          ========================================= */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden bg-zinc-950">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
           <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 150, ease: "linear" }} className="w-[150vw] h-[150vw] bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(234,179,8,0.3)_360deg)] rounded-full" />
        </div>
        
        <div className="relative z-10">
          <h2 className="text-5xl md:text-8xl font-black mb-8 text-white">
            Ein Produkt für <br/>
            <span className="text-yellow-400">Millionen.</span>
          </h2>
          <p className="text-xl md:text-3xl text-zinc-300 font-light max-w-4xl mx-auto leading-relaxed">
            Du hast das perfekte Fundament gebaut. <br />
            <span className="font-bold text-white mt-4 block">Lass uns gemeinsam die Marke aufbauen, die Geschichte schreiben wird.</span>
          </p>
        </div>
      </section>

    </main>
  );
}