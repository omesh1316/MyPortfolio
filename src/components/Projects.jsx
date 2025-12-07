import React, { useState } from "react";
import "../styles/projects.css";
import projects from "../data/projects";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const Projects = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Web", "Game", "Python", "React"];
  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <div ref={ref} className={`projects-section ${isVisible ? 'fade-in-visible' : 'fade-in-hidden'}`}>
      <h2 className="projects-title">My Projects</h2>

      <div className="project-filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects-container">
        {filteredProjects.map((project, index) => (
          <div className="project-card slide-up" key={index}>
            <img src={project.image} alt={project.title} className="project-img" />

            <h3 className="project-name">{project.title}</h3>
            <p className="project-desc">{project.description}</p>

            <a className="project-btn" href={project.link} target="_blank" rel="noreferrer">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
