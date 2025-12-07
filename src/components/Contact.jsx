import React from "react";
import "../styles/contact.css";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const Contact = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div ref={ref} className={`contact-section ${isVisible ? 'fade-in-visible' : 'fade-in-hidden'}`}>
      <h2 className="contact-title">Contact Me</h2>

      <p className="contact-subtext">
        Feel free to reach out for collaborations or project discussions!
      </p>

      <div className="contact-box slide-up">
        <input
          type="text"
          placeholder="Your Name"
          className="contact-input"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="contact-input"
        />
        <textarea
          placeholder="Your Message"
          className="contact-textarea"
        ></textarea>

        <button className="contact-btn">Send Message</button>
      </div>
    </div>
  );
};

export default Contact;
