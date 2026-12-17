import React from 'react';
import { content } from '../data/content';
import './Skills.css';

const Skills = () => {
  const { skills } = content;

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <span className="section-divider"></span>
          <h2 className="font-display section-title">{skills.title}</h2>
        </div>

        <div className="skill-typographic-groups">
          {skills.groups.map((group, index) => (
            <div key={index} className="skill-group">
              <div className="skill-group-name">
                {group.name}
              </div>
              <div className="skill-list">
                {group.items.map((skill, idx) => (
                  <span key={idx} className="skill-item">
                    {skill}
                  </span>
                ))}
                {group.items.length > 0 && (
                  <span className="skill-separator">,</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;