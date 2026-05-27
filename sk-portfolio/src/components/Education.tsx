'use client';
import { motion } from 'framer-motion';

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 relative max-w-4xl mx-auto">
      <div className="space-y-4 mb-16 text-center">
        <span className="text-xs font-bold tracking-widest text-cyber-pink uppercase font-mono">// ACADEMIC MATRIX</span>
        <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-tight">EDUCATION</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyber-pink to-cyber-purple rounded mx-auto" />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-8 rounded-2xl glass-card relative border border-white/5 overflow-hidden group">
        {/* Glow corner accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyber-pink/10 to-transparent pointer-events-none" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h3 className="text-2xl font-black text-white uppercase tracking-wide">
              B.P. Poddar Institute of Management and Technology
            </h3>
            <p className="text-base text-cyber-cyan font-semibold tracking-wider uppercase mt-1">
              Bachelor of Technology (B.Tech) — Information Technology (IT)
            </p>
          </div>
          <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold font-mono tracking-widest text-slate-400 uppercase">
            Undergraduate
          </span>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
          Affiliated to MAKAUT. Merging system engineering theories, data analytics infrastructure, and core compute stacks with management protocols to optimize real-world corporate workflow execution frameworks.
        </p>
      </motion.div>
    </section>
  );
}