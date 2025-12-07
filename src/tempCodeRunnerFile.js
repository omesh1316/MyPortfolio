import React, { useRef } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  const homeRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    window.scrollTo({
      top: ref.current.offsetTop,
      behavior: "smooth",
    });
  };

  return (
    <div className="App">
      <Navbar
        onHomeClick={() => scrollToSection(homeRef)}
        onProjectsClick={() => scrollToSection(projectsRef)}
        onSkillsClick={() => scrollToSection(skillsRef)}
        onContactClick={() => scrollToSection(contactRef)}
      />

      <section ref={homeRef}><Home /></section>
      <section ref={projectsRef}><Projects /></section>
      <section ref={skillsRef}><Skills /></section>
      <section ref={contactRef}><Contact /></section>
    </div>
  );
}

export default App;
