'use client';

import { motion } from 'framer-motion';

export function About() {
  const educations = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'St. Claret College',
      period: 'Pursuing',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Presidency University',
      period: '2022 - 2025',
    },
    {
      degree: 'Pre-University Education (PUC)',
      institution: 'Nitte Pre-University College',
      period: '2020 - 2022',
    },
    {
      degree: 'School Education',
      institution: 'Nitte International School',
      period: '2008 - 2020',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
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
              <span className="text-cyber-neon">01.</span> About Me
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-cyber-neon/50 to-transparent flex-1"></div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-display text-cyber-glow mb-6 uppercase tracking-wider">Career Objective</h3>
            <div className="glass-panel p-8 rounded-lg relative group">
              <div className="absolute top-0 left-0 w-2 h-full bg-cyber-neon opacity-50 group-hover:opacity-100 transition-opacity"></div>
              <p className="text-cyber-text leading-relaxed text-lg">
                Motivated and detail-oriented MCA student with strong knowledge of Java, Python, Web Development, and Database Management. Seeking opportunities to apply technical skills in software development and contribute to innovative projects while continuously learning and growing in the IT industry.
              </p>
              
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-cyber-neon text-sm uppercase tracking-wider mb-1">Location</span>
                  <span className="text-cyber-muted">Bengaluru, Karnataka</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-cyber-neon text-sm uppercase tracking-wider mb-1">Languages</span>
                  <span className="text-cyber-muted">English, Kannada, Hindi</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-display text-cyber-glow mb-6 uppercase tracking-wider">Education Timeline</h3>
            <div className="space-y-6">
              {educations.map((edu, index) => (
                <motion.div 
                  key={index}
                  whileHover={{ x: 10 }}
                  className="glass-panel p-6 rounded-lg border-l-2 border-l-cyber-neon"
                >
                  <h4 className="text-cyber-text font-bold text-lg mb-1">{edu.degree}</h4>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-cyber-muted">{edu.institution}</span>
                    <span className="text-cyber-neon font-mono">{edu.period}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
