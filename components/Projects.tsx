'use client';

import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import Image from 'next/image';

export function Projects() {
  const projects = [
    {
      title: 'Medicine Recommendation System',
      description: 'A system designed to recommend medicines based on symptoms entered by users. Integrates programming logic and database connectivity for efficient storage and retrieval of medicine information. Features an intuitive and interactive user interface to enhance the overall user experience.',
      techStack: ['Java', 'Python', 'MySQL', 'UI/UX'],
      github: 'https://github.com/swapnahp5152',
      live: '#',
      image: '/medicine.jpg.jpeg',
    },
    {
      title: 'Women’s Clothing E-Commerce Website',
      description: 'An online shopping platform for women’s clothing. Implemented complete shopping flows including product listings, shopping cart management, and fully responsive web pages. Connected front-end interfaces with a robust database back-end to ensure smooth functionality.',
      techStack: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
      github: 'https://github.com/swapnahp5152',
      live: '#',
      image: '/clothing-project.jpg',
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="mb-20"
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-cyber-text">
              <span className="text-cyber-neon">03.</span> Projects
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-cyber-neon/50 to-transparent flex-1"></div>
          </div>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row gap-8 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="w-full md:w-3/5 relative group"
              >
                <div className="absolute inset-0 bg-cyber-neon mix-blend-multiply opacity-40 group-hover:opacity-0 transition-opacity duration-300 z-10 rounded-lg"></div>
                <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-cyber-border group-hover:border-cyber-neon transition-colors duration-300">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`w-full md:w-2/5 flex flex-col ${idx % 2 === 0 ? 'md:items-end md:text-right' : 'md:items-start md:text-left'} z-20`}
              >
                <p className="font-mono text-cyber-glow text-sm mb-2 uppercase tracking-wide">Featured Project</p>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-cyber-text mb-6 hover:text-cyber-neon transition-colors cursor-pointer">
                  {project.title}
                </h3>
                
                <div className={`glass-panel p-6 rounded-lg mb-6 shadow-xl ${idx % 2 === 0 ? 'md:-ml-20' : 'md:-mr-20'}`}>
                  <p className="text-cyber-text leading-relaxed text-sm md:text-base">
                    {project.description}
                  </p>
                </div>

                <ul className={`flex flex-wrap gap-4 text-sm font-mono text-cyber-muted mb-6 ${idx % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                  {project.techStack.map(tech => (
                    <li key={tech} className="hover:text-cyber-neon transition-colors">{tech}</li>
                  ))}
                </ul>

                <div className="flex items-center gap-6 text-cyber-muted">
                  <a href={project.github} className="hover:text-cyber-glow hover:-translate-y-1 transition-transform" aria-label="GitHub">
                    <FaGithub size={22} />
                  </a>
                  <a href={project.live} className="hover:text-cyber-glow hover:-translate-y-1 transition-transform" aria-label="Live Demo">
                    <FaExternalLinkAlt size={20} />
                  </a>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
