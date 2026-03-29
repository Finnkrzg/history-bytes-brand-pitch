"use client";

import { motion, Variants } from "framer-motion";

export default function StrategySection() {
  // Das sind die Daten für unsere 3 Karten. So bleibt der Code übersichtlich.
  const cards = [
    {
      title: "Content",
      subtitle: "Von Daten zu Mustern",
      description: "Wir destillieren komplexe Historie in glasklare, anwendbare Taktiken. Keine graue Theorie, sondern strategische Blaupausen für heute.",
      icon: "📊" 
    },
    {
      title: "Tool",
      subtitle: "Dein Arsenal",
      description: "Ein interaktives Interface, das dir genau die historischen Präzedenzfälle liefert, die du für dein aktuelles Problem brauchst.",
      icon: "⚡"
    },
    {
      title: "Identity",
      subtitle: "Du bist der Autor",
      description: "Wir geben dir das Werkzeug, aber die Zukunft schreibst du selbst. 'Own the Past. Write the Future.' in Aktion.",
      icon: "🖋️"
    }
  ];

  // Animation für den Container (die Karten fliegen nacheinander ein)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  // Animation für die einzelne Karte beim Scrollen
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 15, stiffness: 100 }
    }
  };

  return (
    <section className="min-h-screen w-full bg-black py-32 px-4 relative flex flex-col items-center justify-center">
      {/* Subtiler türkiser Hintergrund-Glow für die gesamte Sektion */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-cyan-900/10 blur-[120px] rounded-full z-0 pointer-events-none"></div>

      <motion.div 
        className="text-center mb-20 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Die Strategie</h2>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto">Drei Säulen, die History Bytes vom Archiv zum Werkzeug machen.</p>
      </motion.div>

      {/* Das Grid-Layout für die Karten (1 Spalte auf Handy, 3 auf dem Desktop) */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
  {cards.map((card, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            // Framer Motion übernimmt NUR noch das Skalieren (Vergrößern)
            whileHover={{ scale: 1.05 }} 
            // Tailwind übernimmt die Farben via "hover:border-cyan-500/50" und "hover:shadow-..."
            className="bg-zinc-950 border border-zinc-800 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] p-8 rounded-2xl flex flex-col h-full transition-all duration-300 relative overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-transparent group-hover:from-cyan-500/5 transition-all duration-500 z-0"></div>
            
            <div className="text-4xl mb-6 relative z-10">{card.icon}</div>
            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">{card.title}</h3>
            <h4 className="text-cyan-400 text-sm font-semibold uppercase tracking-wider mb-4 relative z-10">{card.subtitle}</h4>
            <p className="text-zinc-400 leading-relaxed relative z-10 flex-grow">{card.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}