import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Data Science Intern',
    company: 'Tech Company',
    date: 'Jan 2023 - Jun 2023',
    description: 'Worked on predictive models, data visualization, and log intelligence systems.'
  },
  {
    role: 'Freelance Developer',
    company: 'Self-Employed',
    date: '2022 - Present',
    description: 'Built various full-stack applications including Agri-Ecom platforms.'
  }
];

const Experience = () => {
  return (
    <div className="pt-20">
      <h2 className="text-4xl font-bold mb-16 text-center glow-text text-cyber-accent">Experience Timeline</h2>
      
      <div className="relative border-l-2 border-cyber-accent/30 ml-4 md:ml-1/2 max-w-3xl mx-auto space-y-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute w-4 h-4 rounded-full bg-cyber-accent left-[-9px] top-1.5 glow-border" />
            <div className="glass p-6 rounded-2xl hover:glow-border transition-shadow cursor-pointer">
              <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
              <h4 className="text-lg text-cyber-accent mb-3">{exp.company}</h4>
              <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-sm font-mono text-gray-300 mb-4">{exp.date}</span>
              <p className="text-gray-400">{exp.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
