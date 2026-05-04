import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 p-6 glass mx-auto mt-4 max-w-5xl rounded-full flex justify-between items-center transition-all">
      <div className="font-mono font-bold text-xl tracking-wider text-cyber-accent glow-text cursor-pointer">
        PORTFOLIO
      </div>
      <div className="flex gap-8 text-sm uppercase tracking-widest">
        <a href="#home" className="hover:text-cyber-accent transition-colors">Home</a>
        <a href="#experience" className="hover:text-cyber-accent transition-colors">Experience</a>
        <a href="#projects" className="hover:text-cyber-accent transition-colors">Projects</a>
        <a href="#certifications" className="hover:text-cyber-accent transition-colors">Certifications</a>
      </div>
    </nav>
  );
};

export default Navbar;
