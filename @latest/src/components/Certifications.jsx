import React from 'react';
import { content } from '../data/content';
import ScrollReveal from '../component/ScrollReveal';
import './Certifications.css';

const Certifications = () => {
  const { certifications } = content;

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
      <section id="certifications" className="certifications-section">
        <div className="container">
          <div className="section-header">
            <span className="section-divider"></span>
            <h2 className="font-display section-title">{certifications.title}</h2>
          </div>

          <ul className="certifications-list">
            {certifications.items.map((cert, idx) => (
              <li key={idx} className="cert-item">
                <span className="cert-name">{cert}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ScrollReveal>
  );
};

export default Certifications;
