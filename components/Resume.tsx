'use client';

import { motion } from 'framer-motion';
import { FaDownload } from 'react-icons/fa';

export function Resume() {
  return (
    <section id="resume" className="py-24 relative bg-cyber-glass-bg">
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cyber-text mb-6">
            Looking for my <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon to-cyber-glow text-glow">Resume?</span>
          </h2>
          <p className="text-cyber-muted mb-10 max-w-2xl mx-auto">
            Get a comprehensive overview of my education, technical skills, projects, and strengths. Let&apos;s build something amazing together.
          </p>

          <a 
            href="/Swapna_Resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-cyber-neon text-cyber-neon font-bold uppercase tracking-wider hover:bg-cyber-neon hover:text-cyber-bg transition-all box-glow-strong group"
          >
            <FaDownload className="group-hover:animate-bounce" />
            Download CV
          </a>
        </motion.div>
      </div>
    </section>
  );
}
