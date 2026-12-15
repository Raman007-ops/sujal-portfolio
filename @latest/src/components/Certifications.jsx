import React from 'react';
import { content } from '../data/content';
import { Award } from 'lucide-react';
import './Certifications.css';

const Certifications = () => {
  const { certifications } = content;

  return (
    <section id="certifications" className="certifications-section">
      <div className="container">
        <div className="section-header">
          <span className="font-mono-tech section-number">{certifications.number}</span>
          <span className="section-divider"></span>
          <h2 className="font-display section-title">{certifications.title}</h2>
        </div>

        <div className="certifications-grid">
          {certifications.items.map((cert, idx) => (
            <div key={idx} className="cert-item">
              <div className="cert-icon-box">
                <Award size={18} className="cert-icon" />
              </div>
              <span className="font-mono-tech cert-name">
                {cert}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
