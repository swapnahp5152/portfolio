'use client';

import { motion } from 'framer-motion';

export function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Java', 'Python', 'C'],
    },
    {
      title: 'Web Technologies',
      skills: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      title: 'Database',
      skills: ['MySQL'],
    },
    {
      title: 'Core Concepts',
      skills: ['Object-Oriented Programming', 'Data Structures'],
    },
    {
      title: 'Tools',
      skills: ['Git', 'VS Code'],
    },
  ];

  const strengths = [
    'Quick Learner',
    'Problem Solving Skills',
    'Team Collaboration',
    'Good Communication Skills',
    'Adaptability'
  ];

  return (
    <section id="skills" className="py-24 relative bg-cyber-glass-bg">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="mb-16 flex justify-end"
        >
          <div className="flex items-center gap-4 w-full flex-row-reverse">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-cyber-text">
              Technical Skills <span className="text-cyber-neon">.02</span>
            </h2>
            <div className="h-[1px] bg-gradient-to-l from-cyber-neon/50 to-transparent flex-1"></div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-lg group hover:border-cyber-glow/50 transition-all duration-300"
            >
              <h3 className="text-cyber-neon font-display text-lg mb-4 uppercase tracking-widest">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 bg-cyber-surface border border-cyber-border rounded text-cyber-muted text-sm group-hover:border-cyber-neon/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-8 rounded-lg max-w-2xl"
          >
            <h3 className="text-2xl font-display text-cyber-text mb-6 flex items-center gap-3">
              <span className="w-2 h-2 bg-cyber-glow box-glow inline-block"></span>
              Strengths
            </h3>
            <ul className="space-y-4 grid sm:grid-cols-2 gap-4">
              {strengths.map((strength) => (
                <li key={strength} className="flex items-center gap-3 text-cyber-muted m-0">
                  <span className="text-cyber-neon">▹</span> {strength}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
