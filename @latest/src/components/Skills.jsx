import React from 'react';
import { content } from '../data/content';
import ScrollReveal from '../component/ScrollReveal';
import './Skills.css';

const Skills = () => {
  const { skills } = content;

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
      <section id="skills" className="skills-section">
        <div className="container">
          <div className="section-header">
            <span className="section-divider"></span>
            <h2 className="font-display section-title">{skills.title}</h2>
          </div>

          <div className="skills-groups">
            {skills.groups.map((group, index) => (
              <div key={index} className="skill-group-item">
                <h3 className="font-mono-tech skill-group-name">
                  {group.name}
                </h3>
                <div className="skill-tags-wrapper">
                  {group.items.map((skill, idx) => (
                    <span key={idx} className="font-mono-tech skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
};

export default Skills;