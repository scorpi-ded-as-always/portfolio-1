export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6 text-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
        <div>
          © {new Date().getFullYear()} SK SHAHIN REZA. All operational logs secured.
        </div>
        <div className="flex gap-6 uppercase tracking-widest">
          <a href="https://www.linkedin.com/in/sk-shahin-reza/" target="_blank" rel="noopener noreferrer" className="hover:text-cyber-cyan transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-cyber-pink transition-colors">Back To Core Base</a>
        </div>
      </div>
    </footer>
  );
}