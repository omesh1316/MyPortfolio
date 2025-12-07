import React from "react";
import "../styles/home.css";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import Lottie from "lottie-react";
import developerAnimation from "../animations/developer.json";

const Home = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div ref={ref} className={`home-container ${isVisible ? 'fade-in-visible' : 'fade-in-hidden'}`}>
      <div className="home-left">
        <h1 className="home-title">Hi, I'm <span className="highlight">Omesh</span></h1>
        <p className="home-subtitle">
          A passionate <b>Frontend Developer</b> building modern and responsive web apps.
        </p>

        <div className="home-buttons">
          <button className="home-btn">View My Work</button>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="home-btn resume-btn">View Resume</a>
        </div>
      </div>

      <div className="home-right">
        <img
          src="/assets/profile.png"
          alt="Profile"
          className="home-img slide-in-right"
        />
      </div>
    </div>
  );
};

export default Home;
