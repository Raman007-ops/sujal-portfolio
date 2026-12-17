import React from 'react';
import { content } from '../data/content';
import ScrollReveal from '../component/ScrollReveal';
import './About.css';

const About = () => {
  const { about } = content;

  return (
    <ScrollReveal
      mode="enter"
      effect="rise"
      stagger={0.05}
      duration={0.8}
      baseOpacity={0}
      baseRotation={0}
      blurStrength={0}
      enableBlur={false}
    >
      <section id="about" className="about-section">
        <div className="container">
          <div className="section-header">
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
              <span className="focus-heading">Core focus areas</span>
              <ul className="focus-tags">
                {about.focusTags.map((tag, idx) => (
                  <li key={idx} className="focus-tag">{tag}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
};

export default About;
