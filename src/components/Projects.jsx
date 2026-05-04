import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Agri-Ecom',
    description: 'A full-stack agricultural e-commerce platform with real-time tracking.',
    span: 'col-span-1 md:col-span-2 row-span-2',
    color: 'from-green-500/20 to-emerald-900/20',
  },
  {
    title: 'Distributed Log Intelligence',
    description: 'Highly scalable log monitoring and analysis system.',
    span: 'col-span-1 row-span-1',
    color: 'from-blue-500/20 to-indigo-900/20',
  },
  {
    title: 'AI Chat Assistant',
    description: 'Conversational agent built using modern LLMs.',
    span: 'col-span-1 row-span-1',
    color: 'from-purple-500/20 to-fuchsia-900/20',
  },
];

const Projects = () => {
  return (
    <div className="pt-20">
      <h2 className="text-4xl font-bold mb-12 text-center glow-text text-cyber-accent">Featured Projects</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`glass rounded-3xl p-8 flex flex-col justify-end relative overflow-hidden group cursor-pointer ${project.span}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
            
            <div className="relative z-10 transform group-hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-400 group-hover:text-gray-200 transition-colors">{project.description}</p>
            </div>
            
            <div className="absolute top-8 right-8 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:rotate-45">
              ↗
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
