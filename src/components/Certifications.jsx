import React from "react";
import "../styles/certifications.css";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const certifications = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2024",
    link: "#"
  },
  {
    title: "React Developer Certification",
    issuer: "Meta",
    date: "2023",
    link: "#"
  },
  {
    title: "Full Stack Web Development",
    issuer: "Udemy",
    date: "2023",
    link: "#"
  }
];

const Certifications = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div ref={ref} className={`certifications-section ${isVisible ? 'fade-in-visible' : 'fade-in-hidden'}`}>
      <h2 className="certifications-title">Certifications</h2>
      
      <div className="certifications-container">
        {certifications.map((cert, index) => (
          <div key={index} className="cert-card slide-up">
            <h3 className="cert-title">{cert.title}</h3>
            <p className="cert-issuer">{cert.issuer}</p>
            <p className="cert-date">{cert.date}</p>
            <a href={cert.link} className="cert-link" target="_blank" rel="noreferrer">
              View Certificate →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certifications;
