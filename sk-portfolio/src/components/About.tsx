'use client';
import { motion } from 'framer-motion';

export default function About() {
  const Metrics = [
    { value: '3+', label: 'Years Startup Focus' },
    { value: '10+', label: 'Brands Partnered' },
    { value: '50+', label: 'Esports Events Run' },
    { value: '100%', label: 'Execution Metrics' }
  ];

  return (
    <section id="about" className="py-24 px-6 relative max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Header Summary */}
        <div className="lg:col-span-4 space-y-4">
          <span className="text-xs font-bold tracking-widest text-cyber-pink uppercase font-mono">// CORE DOSSIER</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight">
            ABOUT ME
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyber-pink to-cyber-purple rounded" />
        </div>

        {/* Narrative Panel */}
        <div className="lg:col-span-8 space-y-8">
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light">
            I am an ambitious Operations Executive and IT Undergraduate combining systematic workflow architectures with growth-stage ecosystem deployment. Operating at the frontlines of both traditional tech startups and international competitive esports management, I manage hyper-efficient pipelines, structure cross-department budgeting, and scale cross-functional teams.
          </p>
          <p className="text-slate-400 leading-relaxed text-base">
            From fundraising and direct stakeholder management as a startup Chief Operating Officer to leading regional tournament operations for premiere gaming banners, my core strengths lay in translating ambitious visions into meticulous execution workflows. I unify strategy, business architecture, sponsor relations, and tech development seamlessly.
          </p>

          {/* Quick Metrics Track */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            {Metrics.map((m, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="p-4 rounded-xl glass-card text-center border border-white/5">
                <div className="text-2xl md:text-3xl font-black text-cyber-cyan mb-1">{m.value}</div>
                <div className="text-xs uppercase text-slate-500 tracking-wider font-medium">{m.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}