import React from 'react';
import { content } from '../data/content';
import './Education.css';

const Education = () => {
  const { education } = content;

  return (
    <section id="education" className="education-section">
      <div className="container">
        <div className="section-header">
          <span className="font-mono-tech section-number">{education.number}</span>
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
        </div>
      </div>
    </section>
  );
};

export default Education;
