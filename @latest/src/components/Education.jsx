import React from 'react';
import { content } from '../data/content';
import SpecularButton from '../component/SpecularButton';
import ScrollReveal from '../component/ScrollReveal';
import './Education.css';

const Education = () => {
  const { education } = content;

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
      <section id="education" className="education-section">
        <div className="container">
          <div className="section-header">
            <span className="section-divider"></span>
            <h2 className="font-display section-title">{education.title}</h2>
          </div>

          <div className="education-card">
            {education.items.map((edu, idx) => (
              <div key={idx} className="edu-item">
                <div className="edu-info">
                  <span className="font-mono-tech edu-school">{edu.school}</span>
                  <h3 className="font-display edu-degree">{edu.degree}</h3>
                  <p className="edu-focus">
                    Focus areas: {edu.focus}
                  </p>
                </div>
                <div className="edu-meta">
                  <span className="font-mono-tech edu-date">{edu.date}</span>
                  <span className="font-mono-tech edu-gpa">
                    {edu.gpa}
                  </span>
                </div>
              </div>
            ))}
            <SpecularButton
              size="sm"
              tint="#D2191F"
              tintOpacity={0.04}
              textColor="#FFFFFF"
              lineColor="#D2191F"
              baseColor="#525252"
              intensity={1}
              style={{ marginTop: '2rem', alignSelf: 'center' }}
            >
              Learn More
            </SpecularButton>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
};

export default Education;
