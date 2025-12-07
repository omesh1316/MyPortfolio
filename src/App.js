import React, { useRef } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const homeRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const certificationsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    window.scrollTo({
      top: ref.current.offsetTop,
      behavior: "smooth",
    });
  };

  return (
    <div className="App">
      <ThemeToggle />
      <Navbar
        onHomeClick={() => scrollToSection(homeRef)}
        onProjectsClick={() => scrollToSection(projectsRef)}
        onSkillsClick={() => scrollToSection(skillsRef)}
        onCertificationsClick={() => scrollToSection(certificationsRef)}
        onContactClick={() => scrollToSection(contactRef)}
      />

      <section ref={homeRef}>
        <Home />
      </section>

      <section ref={projectsRef}>
        <Projects />
      </section>

      <section ref={skillsRef}>
        <Skills />
      </section>

      <section ref={certificationsRef}>
        <Certifications />
      </section>

      <section ref={contactRef}>
        <Contact />
      </section>
    </div>
  );
}

export default App;
