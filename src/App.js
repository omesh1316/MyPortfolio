import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Cursor from './components/Cursor';

function App() {
  return (
    <div className="min-h-screen bg-cyber-dark text-white font-sans relative">
      <Cursor />
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-32">
        <section id="home"><Hero /></section>
        <section id="experience"><Experience /></section>
        <section id="projects"><Projects /></section>
        <section id="certifications"><Certifications /></section>
      </main>
    </div>
  );
}

export default App;
