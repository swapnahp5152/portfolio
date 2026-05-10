'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyber-neon rounded-full blur-[150px] opacity-[0.03] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] bg-gradient-to-l from-cyber-neon/50 to-transparent w-24"></div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-cyber-text">
              Get In Touch
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-cyber-neon/50 to-transparent w-24"></div>
          </div>
          <p className="text-cyber-muted mt-4 max-w-lg mx-auto">
            I&apos;m currently seeking new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="glass-panel p-8 rounded-lg">
              <h3 className="text-2xl font-display text-cyber-glow mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <ContactInfoItem icon={<FaEnvelope />} title="Email" value="swapnahp0@gmail.com" href="mailto:swapnahp0@gmail.com" />
                <ContactInfoItem icon={<FaPhoneAlt />} title="Phone" value="9980341600" href="tel:9980341600" />
                <ContactInfoItem icon={<FaMapMarkerAlt />} title="Location" value="Bengaluru, Karnataka, India" />
              </div>

              <div className="mt-10 pt-8 border-t border-cyber-border">
                <h4 className="text-sm uppercase tracking-widest text-cyber-muted mb-4">Connect With Me</h4>
                <div className="flex gap-4">
                  <SocialLink href="https://www.linkedin.com/in/swapnahp03" icon={<FaLinkedin size={24} />} />
                  <SocialLink href="https://github.com/swapnahp5152" icon={<FaGithub size={24} />} />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form className="glass-panel p-8 rounded-lg flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <h3 className="text-2xl font-display text-cyber-text mb-2">Send a Message</h3>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-mono text-cyber-neon">01. Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="bg-cyber-surface border border-cyber-border rounded p-3 text-cyber-text focus:outline-none focus:border-cyber-glow focus:ring-1 focus:ring-cyber-glow transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-mono text-cyber-neon">02. Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="bg-cyber-surface border border-cyber-border rounded p-3 text-cyber-text focus:outline-none focus:border-cyber-glow focus:ring-1 focus:ring-cyber-glow transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-mono text-cyber-neon">03. Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="bg-cyber-surface border border-cyber-border rounded p-3 text-cyber-text focus:outline-none focus:border-cyber-glow focus:ring-1 focus:ring-cyber-glow transition-all resize-none"
                  placeholder="Hello!"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="mt-4 py-4 w-full bg-transparent border border-cyber-neon text-cyber-neon font-bold uppercase tracking-wider hover:bg-cyber-neon hover:text-cyber-bg transition-all box-glow"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactInfoItem({ icon, title, value, href }: { icon: React.ReactNode, title: string, value: string, href?: string }) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="w-12 h-12 bg-cyber-surface rounded flex items-center justify-center text-cyber-neon border border-cyber-border group-hover:border-cyber-glow transition-colors">
        {icon}
      </div>
      <div>
        <p className="text-sm text-cyber-muted capitalize">{title}</p>
        {href ? (
          <a href={href} className="text-cyber-text hover:text-cyber-neon transition-colors">{value}</a>
        ) : (
          <p className="text-cyber-text">{value}</p>
        )}
      </div>
    </div>
  );
}

function SocialLink({ href, icon }: { href: string, icon: React.ReactNode }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-10 h-10 flex items-center justify-center border border-cyber-border rounded text-cyber-muted hover:text-cyber-neon hover:border-cyber-neon hover:-translate-y-1 transition-all"
    >
      {icon}
    </a>
  );
}
