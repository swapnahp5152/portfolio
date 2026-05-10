'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden">
      {/* Background glowing elements */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-cyber-neon rounded-full blur-[150px] opacity-[0.05] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-cyber-glow rounded-full blur-[120px] opacity-[0.05] translate-x-1/2 -translate-y-1/3 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-6"
        >
          <motion.div variants={itemVariants} className="inline-block px-4 py-2 border border-cyber-border rounded-full glass-panel">
            <span className="text-cyber-neon text-xs font-mono tracking-widest uppercase">System Initialized // Web Developer</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl lg:text-7xl font-display font-bold leading-tight">
            Hi, I&apos;m <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon to-cyber-glow text-glow glitch-effect" data-text="Swapna H P">
              Swapna H P
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-cyber-muted max-w-lg leading-relaxed">
            Motivated and detail-oriented software developer with strong knowledge of Java, Python, Web Development, and Database Management. Focused on building innovative solutions.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-4">
            <Link 
              href="#contact"
              className="px-8 py-3 bg-cyber-neon text-cyber-surface font-bold uppercase tracking-wider text-sm hover:opacity-80 transition-all box-glow-strong whitespace-nowrap text-center"
            >
              Contact
            </Link>
            <a 
              href="tel:9980341600"
              className="px-8 py-3 bg-cyber-neon text-cyber-surface font-bold uppercase tracking-wider text-sm hover:opacity-80 transition-all box-glow-strong whitespace-nowrap text-center flex items-center justify-center gap-2"
            >
              <FaPhone size={14} /> Call Me
            </a>
            <a 
              href="/Swapna_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-cyber-border text-cyber-neon font-bold uppercase tracking-wider text-sm hover:bg-cyber-neon/10 transition-all box-glow whitespace-nowrap text-center"
            >
              Get Resume
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-6 mt-8">
            <SocialIcon href="https://www.linkedin.com/in/swapnahp03" icon={<FaLinkedin size={20} />} />
            <SocialIcon href="https://github.com/swapnahp5152" icon={<FaGithub size={20} />} />
            <SocialIcon href="mailto:swapnahp0@gmail.com" icon={<FaEnvelope size={20} />} />
            <SocialIcon href="tel:9980341600" icon={<FaPhone size={20} />} />
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative hidden md:flex justify-center items-center"
        >
          {/* Cyberpunk portrait placeholder */}
          <div className="relative w-[400px] h-[500px]">
            <div className="absolute inset-0 border-2 border-cyber-neon rounded-lg rotate-3 opacity-50 box-glow"></div>
            <div className="absolute inset-0 border-2 border-cyber-glow rounded-lg -rotate-3 opacity-30 box-glow"></div>
            <div className="absolute inset-0 glass-panel z-10 flex items-center justify-center overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-full opacity-20" style={{
                 backgroundImage: 'linear-gradient(transparent 50%, rgba(var(--cyber-shadow-color), 0.25) 50%)',
                 backgroundSize: '100% 4px',
               }}></div>
               <Image 
                 src="/profile.jpg" 
                 alt="Swapna H P" 
                 width={400}
                 height={500}
                 priority
                 unoptimized
                 className="w-full h-full object-cover transition-all duration-500" 
                 referrerPolicy="no-referrer"
               />
            </div>
            {/* Decorative tech bits */}
            <div className="absolute -top-4 -right-4 w-12 h-12 border-t-2 border-r-2 border-cyber-neon"></div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 border-b-2 border-l-2 border-cyber-neon"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialIcon({ href, icon }: { href: string, icon: React.ReactNode }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-cyber-muted hover:text-cyber-neon hover:scale-110 transition-all duration-300"
    >
      {icon}
    </a>
  );
}
