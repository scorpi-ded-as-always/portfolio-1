'use client';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative max-w-6xl mx-auto">
      {/* Premium Glass Banner Wrapper */}
      <div className="rounded-3xl border border-white/5 glass-card overflow-hidden p-8 md:p-12 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center shadow-[0_0_50px_rgba(0,240,255,0.1)]">
        
        {/* Background Accent Gradients */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-cyan/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyber-pink/10 rounded-full blur-[80px] pointer-events-none" />

        {/* Info Column */}
        <div className="lg:col-span-5 space-y-6 z-10 text-center lg:text-left">
          <span className="text-xs font-bold tracking-widest text-cyber-cyan uppercase font-mono">// COMMUNICATIONS NODE</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight leading-none">
            LET'S BUILD <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink">SOMETHING BIG</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Whether you are looking to scale an early stage technical startup infrastructure, map global esports pipelines, or build enterprise brand equity—let's open the interface channels.
          </p>

          <div className="flex flex-col space-y-3 pt-2 text-sm text-slate-300 font-mono items-center lg:items-start">
            <a href="https://www.linkedin.com/in/sk-shahin-reza/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-cyber-cyan transition-colors">
              <span className="text-cyber-cyan">▣</span> linkedin.com/in/sk-shahin-reza
            </a>
            <div className="flex items-center gap-3">
              <span className="text-cyber-pink">▣</span> connect.shahinreza@gmail.com
            </div>
          </div>
        </div>

        {/* Premium Native Interactive Form Panel */}
        <div className="lg:col-span-7 z-10">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col space-y-2">
              <label className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold">Ident Name</label>
              <input type="text" placeholder="e.g. Jaeger" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-cyan transition-colors" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold">Secure Email</label>
              <input type="email" placeholder="e.g. operator@node.io" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-cyan transition-colors" />
            </div>
            <div className="flex flex-col space-y-2 md:col-span-2">
              <label className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold">Transmission Directive</label>
              <textarea rows={4} placeholder="Type your strategic proposal here..." className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyber-cyan transition-colors resize-none" />
            </div>
            
            <button type="submit" className="md:col-span-2 w-full py-4 rounded-xl bg-gradient-to-r from-cyber-purple via-cyber-pink to-cyber-blue text-white font-extrabold tracking-widest uppercase text-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(157,78,221,0.3)]">
              Transmit Payload // Send
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}