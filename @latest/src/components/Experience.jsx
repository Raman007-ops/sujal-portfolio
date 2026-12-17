import React from 'react';
import { content } from '../data/content';
import './Experience.css';

const Experience = () => {
  const { experience } = content;

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header">
          <span className="section-divider"></span>
          <h2 className="font-display section-title">{experience.title}</h2>
        </div>

        <div className="experience-ledger">
          {experience.items.map((item, index) => (
            <div key={index} className="experience-ledger-row">
              <div className="experience-ledger-date">
                {item.date}
              </div>
              <div className="experience-ledger-right">
                <div className="exp-title">{item.title}</div>
                <div className="exp-company">{item.company}</div>
                <p className="exp-description">
                  {item.bullets.map((bullet, i) => (
                    <span key={i}>
                      {bullet}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;