import React from 'react';
import { content } from '../data/content';
import './About.css';

const About = () => {
  const { about } = content;

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <span className="font-mono-tech section-number">{about.number}</span>
          <span className="section-divider"></span>
          <h2 className="font-display section-title">{about.title}</h2>
        </div>

        <div className="about-grid">
          <div className="about-text-col">
            <p className="about-paragraph">
              {about.paragraph}
            </p>
          </div>

          <div className="about-focus-col">
            <span className="font-mono-tech focus-heading">CORE FOCUS AREAS</span>
            {about.focusTags.map((tag, idx) => (
              <div key={idx} className="focus-tag-row">
                <span className="font-mono-tech">{tag}</span>
                <span className="focus-slash">/</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
