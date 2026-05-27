'use client';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: "Quantum Playgrounds (Start-up)",
    role: "Chief Operating Officer",
    period: "Present",
    points: [
      "Oversaw day-to-day operational activities and organizational management models.",
      "Worked closely with cross-functional teams to achieve business targets and strategic operational benchmarks.",
      "Managed investor pitching cycles, high-tier brand relations, and institutional business communications.",
      "Developed organizational scaling strategies to drastically optimize internal efficiency and delivery metrics."
    ]
  },
  {
    company: "Big Brother Esports",
    role: "Head Manager (BGMI)",
    period: "Esports Lifecycle",
    points: [
      "Managed and supervised competitive BGMI scrims and top-tier tournament operations.",
      "Coordinated teams, schedules, and live execution pipelines to ensure clean administrative compliance.",
      "Handled player relations, roster wellness monitoring, and data-driven performance metrics tracking.",
      "Maintained structured operational workflows to scale ecosystem event productivity."
    ]
  },
  {
    company: "W2R E-Sports",
    role: "Finance Head",
    period: "Operations Cycle",
    points: [
      "Managed complete multi-tier financial processes, precise expense auditing, and organizational budgeting maps.",
      "Led client outreach initiatives and negotiated high-value brand partnership contracts.",
      "Directed collaborations, handled cashflow tracking reports, and prepared transparent financial performance documentation.",
      "Optimized operational run-time budgets to secure long-term capital sustainability."
    ]
  },
  {
    company: "Google Developer Group BPPIMT",
    role: "Marketing & Outreach Lead",
    period: "Community Cycle",
    points: [
      "Promoted large-scale technical events and dev community initiatives across multiple digital networks.",
      "Interfaced directly with corporate sponsors, developer advocates, and ecosystem partners.",
      "Led inbound digital campaigns to accelerate event conversion metrics and audience participation records.",
      "Strengthened external public relation parameters and overall visibility vectors for the localized developer matrix."
    ]
  },
  {
    company: "Insanity Crew",
    role: "Level Design Team Lead",
    period: "Creative Cycle",
    points: [
      "Supervised multiple concurrent design projects, production timelines, and spatial digital asset logs.",
      "Coordinated cross-functional creative departments to ensure timely engineering delivery pipelines.",
      "Pioneered workflow optimization models across multi-tiered team parameters.",
      "Supported HR onboarding workflows and strategic asset task delegation to maintain peak operations."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative max-w-5xl mx-auto">
      <div className="space-y-4 mb-20 text-center">
        <span className="text-xs font-bold tracking-widest text-cyber-purple uppercase font-mono">// OPERATIONAL CHRONOLOGY</span>
        <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight">EXPERIENCE TIMELINE</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyber-purple to-cyber-pink rounded mx-auto" />
      </div>

      <div className="relative border-l border-white/10 ml-4 md:ml-32 pl-8 space-y-12">
        {experiences.map((exp, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} className="relative group">
            
            {/* Timeline node icon */}
            <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-cyber-bg border-2 border-cyber-purple flex items-center justify-center shadow-[0_0_10px_#9d4edd] group-hover:border-cyber-cyan group-hover:shadow-[0_0_10px_#00f0ff] transition-all duration-300">
              <div className="w-2 h-2 rounded-full bg-cyber-purple group-hover:bg-cyber-cyan transition-colors" />
            </div>

            {/* Float Date Pill Left Side on Desktop */}
            <div className="hidden md:block absolute -left-40 top-1 text-right w-28 text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
              {exp.period}
            </div>

            {/* Container */}
            <div className="p-6 rounded-2xl glass-card border border-white/5 hover:border-cyber-purple/30 transition-all duration-300 relative">
              <span className="md:hidden block text-xs font-bold font-mono tracking-wider text-cyber-cyan uppercase mb-2">
                {exp.period}
              </span>
              <h3 className="text-xl font-extrabold text-white uppercase tracking-wide">
                {exp.role}
              </h3>
              <h4 className="text-sm font-semibold text-cyber-cyan/90 tracking-wider uppercase mb-4">
                {exp.company}
              </h4>

              <ul className="space-y-2.5 text-slate-400 text-sm leading-relaxed list-none">
                {exp.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2">
                    <span className="text-cyber-purple font-bold mt-0.5">▪</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}