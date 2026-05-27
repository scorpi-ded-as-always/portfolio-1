'use client';
import { motion } from 'framer-motion';

const items = [
  {
    tag: "Esports Ecosystem",
    title: "Alpha Grid Integration",
    desc: "Architected a custom tournament automation pipeline managing up to 200+ concurrent BGMI scrim entries, tracking statistical user metrics with immediate visual data pipelines.",
    accent: "from-cyber-cyan to-cyber-blue"
  },
  {
    tag: "Startup Growth",
    title: "Quantum Pitch Deployment",
    desc: "Formulated complete capital valuation dashboards and organizational growth playbooks for seed-stage tracking. Overhauled core execution workflows.",
    accent: "from-cyber-purple to-cyber-pink"
  },
  {
    tag: "Marketing Campaign",
    title: "Nexus Community Scaling",
    desc: "Engineered and deployed decentralized digital outreach funnels for regional technical activations, breaking historical registration baselines by over 45%.",
    accent: "from-cyber-blue to-cyber-purple"
  }
];

export default function Projects() {
  return (
    <section id="achievements" className="py-24 px-6 relative max-w-7xl mx-auto">
      <div className="space-y-4 mb-16 text-center md:text-left">
        <span className="text-xs font-bold tracking-widest text-cyber-cyan uppercase font-mono">// EXECUTION VERIFICATION</span>
        <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight">PROJECTS & ACHIEVEMENTS</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-pink rounded mx-auto md:mx-0" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} className="flex flex-col rounded-2xl glass-card border border-white/5 overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
            <div className={`h-2 w-full bg-gradient-to-r ${item.accent}`} />
            <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-[10px] font-bold font-mono uppercase tracking-widest text-slate-500 block mb-2">
                  // {item.tag}
                </span>
                <h3 className="text-xl font-bold text-white uppercase tracking-wide group-hover:text-cyber-cyan transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mt-3">
                  {item.desc}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-bold font-mono tracking-widest uppercase text-cyber-cyan group-hover:underline cursor-pointer">
                <span>SYSTEM_LOGS.EXE</span>
                <span>→</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}