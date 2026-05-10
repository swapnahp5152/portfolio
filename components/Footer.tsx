'use client';

import { FaGithub, FaLinkedin } from 'react-icons/fa';

export function Footer() {
  return (
    <footer className="py-8 border-t border-cyber-border glass-panel">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-2xl font-display font-bold text-cyber-text tracking-widest text-glow">
          SW<span className="text-cyber-neon">.</span>
        </div>
        
        <p className="text-cyber-muted text-sm font-mono flex items-center gap-2">
          Designed & Built by 
          <a href="#" className="text-cyber-neon hover:text-cyber-glow transition-colors">Swapna H P</a>
        </p>

        <div className="flex gap-4">
          <a href="https://www.linkedin.com/in/swapnahp03" target="_blank" rel="noopener noreferrer" className="text-cyber-muted hover:text-cyber-neon transition-colors">
            <FaLinkedin size={20} />
          </a>
          <a href="https://github.com/swapnahp5152" target="_blank" rel="noopener noreferrer" className="text-cyber-muted hover:text-cyber-neon transition-colors">
            <FaGithub size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
