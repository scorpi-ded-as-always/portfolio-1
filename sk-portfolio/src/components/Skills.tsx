'use client';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Operations & Leadership",
    skills: ["Workflow Optimization", "Startup Scale Operations", "Strategic Business Deployment", "Cross-Functional Management", "Team Architecture"]
  },
  {
    title: "Finance & Business Development",
    skills: ["Financial Planning & Budgeting", "Expense Monitoring Pipelines", "Investor Pitching Strategy", "Brand Partnership Ecosystems", "Sponsorship Acquisition"]
  },
  {
    title: "Esports & Event Management",
    skills: ["BGMI Tournament Ecosystems", "Live Broadcast Management", "Player Logistics Tracking", "Operational Compliance", "Competitive Grid Coordination"]
  },
  {
    title: "Marketing & Technical Acumen",
    skills: ["Outreach Campaign Management", "Community Growth Systems", "Information Technology Foundations", "Technical Infrastructure Auditing"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative max-w-7xl mx-auto">
      <div className="space-y-4 mb-16 text-center md:text-left">
        <span className="text-xs font-bold tracking-widest text-cyber-cyan uppercase font-mono">// SKILL ARCHITECTURE</span>
        <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight">CORE COMPETENCIES</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue rounded mx-auto md:mx-0" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((cat, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} className="p-6 rounded-2xl glass-card relative overflow-hidden group border border-white/5">
            
            {/* Hover Accent Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <h3 className="text-xl font-bold uppercase text-white tracking-wide mb-6 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-cyber-cyan shadow-[0_0_8px_#00f0ff]" />
              {cat.title}
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {cat.skills.map((skill, sIdx) => (
                <span key={sIdx} className="px-3.5 py-1.5 rounded-md text-xs font-medium text-slate-300 bg-white/5 border border-white/10 hover:border-cyber-purple/50 hover:text-white transition-all cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}