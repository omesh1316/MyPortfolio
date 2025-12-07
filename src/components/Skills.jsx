import React from "react";
import "../styles/skills.css";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const skillsList = [
  "HTML", "CSS", "JavaScript", "ReactJS",
  "Node.js", "MongoDB", "Git", "Tailwind CSS",
];

const Skills = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div ref={ref} className={`skills-section ${isVisible ? 'fade-in-visible' : 'fade-in-hidden'}`}>
      <h2 className="skills-title">My Skills</h2>

      <div className="skills-container">
        {skillsList.map((skill, index) => (
          <div key={index} className="skill-card bounce-in">
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
