'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const titles = [
  "Esports Operator",
  "Startup Strategist",
  "Operations Leader",
  "Marketing & Outreach Lead",
  "Finance & Business Specialist"
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    };, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Copy Panel */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-center lg:text-left">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-xs uppercase tracking-[0.4em] font-extrabold text-cyber-cyan border border-cyber-cyan/30 px-3 py-1.5 rounded-full bg-cyber-cyan/5 neon-text-glow">
              System Authorization Confirmed
            </span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-5xl md:text-7xl font-extrabold tracking-tight text-white uppercase">
            SK SHAHIN <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink">REZA</span>
          </motion.h1>

          <div className="h-10 md:h-14 flex items-center justify-center lg:justify-start">
            <AnimatePresence mode="wait">
              <motion.span key={index} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.4 }} className="text-xl md:text-3xl font-bold tracking-wide text-slate-300">
                ⚡️ {titles[index]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="max-w-xl mx-auto lg:mx-0 text-slate-400 text-base md:text-lg leading-relaxed">
            Architecting operational scale at the cross-section of high-octane esports management, technical infrastructure, and fast-growth startup ecosystems.
          </motion.p>

          {/* Call To Actions */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
            <a href="#contact" className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyber-cyan to-cyber-blue text-black font-bold tracking-wider uppercase text-sm hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)]">
              Contact Me
            </a>
            <a href="#experience" className="px-8 py-3.5 rounded-xl border border-white/10 glass-card text-white font-bold tracking-wider uppercase text-sm hover:bg-white/5 transition-all">
              View Experience
            </a>
          </motion.div>
        </div>

        {/* Right Graphic Panel (Cyber/Anime Mech Illustration) */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }} className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden glass-card p-4 flex items-center justify-center group shadow-[0_0_40px_rgba(157,78,221,0.2)]">
            
            {/* NOTE: Replace this vector graphic layout with your personal stylized anime file as needed */}
            {/* E.g., <img src="/images/anime-profile.png" alt="SK Shahin Reza Anime Style" className="w-full h-full object-cover rounded-2xl" /> */}
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-cyber-bg via-slate-900 to-black relative flex flex-col justify-center items-center overflow-hidden border border-white/5">
              <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none bg-[radial-gradient(#9d4edd_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Geometric Anime-core HUD elements */}
              <div className="w-40 h-40 rounded-full border-2 border-dashed border-cyber-cyan/30 flex items-center justify-center animate-[spin_20s_linear_infinite]">
                <div className="w-32 h-32 rounded-full border border-cyber-pink/40 flex items-center justify-center animate-[spin_10s_linear_infinite_reverse]" />
              </div>

              {/* Central stylized avatar emblem */}
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 bg-gradient-to-t from-cyber-purple/40 via-transparent to-transparent">
                <span className="text-6xl mb-2">🧬</span>
                <span className="text-xs uppercase tracking-widest font-mono text-cyber-cyan font-bold">OPERATIONS ENGAGED</span>
                <span className="text-[10px] text-slate-500 font-mono mt-1">LATENCY: 0.02ms // SECURE_NODE</span>
              </div>

              {/* Decorative corners */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-cyber-pink" />
            </div>

            {/* Glowing outer rings */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink opacity-30 blur-lg group-hover:opacity-50 transition-opacity duration-500 pointer-events-none -z-10" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}