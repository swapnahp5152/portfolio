'use client';

import { motion } from 'framer-motion';
import { FaFilePdf, FaBook, FaCertificate } from 'react-icons/fa';

export function Publications() {
  const publications = [
    {
      title: 'AI-Powered Medical Recommendation System for Personalized Healthcare',
      book: 'GLOBAL PERSPECTIVES ON MULTIDISCIPLINARY RESEARCH & DEVELOPMENT',
      authors: 'S. Mehek Samrin, Swapna HP, Hiba Fathima, Harshitha H S',
      isbn: '978-81-988103-5-9',
      date: 'May 2025',
      abstract: 'Artificial Intelligence (AI) has revolutionized numerous domains, with personalized healthcare emerging as a prominent beneficiary. AI-powered medical recommendation systems provide tailored healthcare solutions by integrating patient data, medical knowledge, and advanced algorithms. These systems assist clinicians and patients by offering precise diagnostics, treatment suggestions, and preventive care strategies aligned with individual health profiles. By leveraging machine learning, natural language processing, and big data analytics, AI recommendation platforms enhance healthcare delivery, improve outcomes, and reduce costs. This chapter explores the architecture, methodologies, applications, and challenges of AI-driven medical recommendation systems in personalized healthcare.',
      link: '/publication.pdf',
      certificateLink: '/certificate.pdf'
    }
  ];

  return (
    <section id="publications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-cyber-text">
              <span className="text-cyber-neon">04.</span> Publications
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-cyber-neon/50 to-transparent flex-1"></div>
          </div>
        </motion.div>

        <div className="space-y-8">
          {publications.map((pub, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-lg border-l-4 border-l-cyber-neon group hover:border-cyber-glow transition-all"
            >
              <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-bold text-cyber-text group-hover:text-cyber-neon transition-colors">
                    {pub.title}
                  </h3>
                  <p className="text-cyber-muted font-mono text-sm leading-relaxed">
                    {pub.authors}
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-cyber-surface border border-cyber-border rounded text-cyber-neon hover:bg-cyber-neon hover:text-cyber-bg transition-colors whitespace-nowrap"
                  >
                    <FaFilePdf size={18} /> View PDF
                  </a>
                  {pub.certificateLink && (
                    <a 
                      href={pub.certificateLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-transparent border border-cyber-glow rounded text-cyber-glow hover:bg-cyber-glow hover:text-cyber-bg transition-colors whitespace-nowrap"
                    >
                      <FaCertificate size={18} /> View Certificate
                    </a>
                  )}
                </div>
              </div>
              
              <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-6 p-4 bg-cyber-surface/30 rounded border border-cyber-border/30 text-sm font-mono">
                <div className="flex flex-col gap-1">
                  <span className="text-cyber-neon uppercase tracking-wider text-xs">Published In</span>
                  <span className="text-cyber-text">{pub.book}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-cyber-neon uppercase tracking-wider text-xs">ISBN</span>
                  <span className="text-cyber-text">{pub.isbn}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-cyber-neon uppercase tracking-wider text-xs">Date</span>
                  <span className="text-cyber-text">{pub.date}</span>
                </div>
              </div>

              <div className="bg-cyber-surface/50 p-6 rounded border border-cyber-border/50">
                <h4 className="text-cyber-glow text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
                  <FaBook /> Abstract
                </h4>
                <p className="text-cyber-text text-sm leading-relaxed">
                  {pub.abstract}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
