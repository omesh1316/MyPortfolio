import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

const GithubIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg>
);

const LinkedinIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const TwitterIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);

const Hero = () => {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center relative mt-16">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyber-accent opacity-20 blur-[100px] rounded-full pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center"
      >
        <h2 className="text-xl md:text-2xl text-cyber-accent font-mono mb-4 tracking-widest uppercase">
          Welcome to my digital realm
        </h2>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white glow-text">
          I am a{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-accent to-blue-500">
            <Typewriter
              words={['Full Stack Developer', 'Data Scientist', 'UI/UX Enthusiast', 'Cyber-Minimalist']}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Crafting high-end, dynamic web experiences with modern technologies like React, Tailwind, and Framer Motion.
        </p>

        <div className="flex justify-center gap-6">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:glow-border transition-all hover:scale-110 text-gray-300 hover:text-cyber-accent">
            <GithubIcon size={24} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:glow-border transition-all hover:scale-110 text-gray-300 hover:text-cyber-accent">
            <LinkedinIcon size={24} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full hover:glow-border transition-all hover:scale-110 text-gray-300 hover:text-cyber-accent">
            <TwitterIcon size={24} />
          </a>
          <a href="mailto:omeshshewale965@gmail.com" className="p-3 glass rounded-full hover:glow-border transition-all hover:scale-110 text-gray-300 hover:text-cyber-accent">
            <Mail size={24} />
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
