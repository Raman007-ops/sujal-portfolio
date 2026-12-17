import React from 'react';
import { content } from '../data/content';
import { ShieldCheck, Terminal, Search, Lock } from 'lucide-react';
import SpecularButton from '../component/SpecularButton';
import './Experience.css';

const Experience = () => {
  const { experience } = content;

  const steps = [
    { id: "01", name: "DISCOVER", desc: "Understanding lab environments, mapping targets, and analyzing initial security postures.", icon: Search },
    { id: "02", name: "TEST & EXPLOIT", desc: "Performing vulnerability assessment, probing web and network vectors.", icon: Terminal },
    { id: "03", name: "TRIAGE & ANALYZE", desc: "Evaluating SIEM alert logs, incident analysis, and risk scoring.", icon: ShieldCheck },
    { id: "04", name: "REPORT & REMEDIATE", desc: "Documenting actionable findings and security controls recommendations.", icon: Lock },
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header">
          <span className="section-divider"></span>
          <h2 className="font-display section-title">{experience.title}</h2>
        </div>

        <div className="experience-grid">
          {/* Main Experience Column */}
          <div className="experience-main-col">
            {experience.items.map((item, index) => (
              <div key={index} className="experience-card">
                <div className="exp-card-header">
                  <div>
                    <h3 className="font-display exp-title">{item.title}</h3>
                    <span className="font-mono-tech exp-company">{item.company}</span>
                  </div>
                  <span className="font-mono-tech exp-date">{item.date}</span>
                </div>

                <ul className="exp-bullet-list">
                  {item.bullets.map((bullet, i) => (
                    <li key={i} className="exp-bullet-item">
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Security Methodology Sidebar */}
          <div className="methodology-sidebar">
            <div>
              <span className="font-mono-tech methodology-title">SECURITY METHODOLOGY</span>
              <div className="methodology-steps">
                {steps.map((step) => {
                  return (
                    <div key={step.id} className="methodology-step-item">
                      <div className="step-badge font-mono-tech">
                        {step.id}
                      </div>
                      <div>
                        <h4 className="font-mono-tech step-name">{step.name}</h4>
                        <p className="step-desc">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="methodology-footer">
              <p className="font-mono-tech methodology-footer-text">
                Focus: defensible security, risk mitigation, actionable triage
              </p>
            </div>
          </div>
        </div>

        <SpecularButton
          size="sm"
          tint="#D2191F"
          tintOpacity={0.04}
          textColor="#FFFFFF"
          lineColor="#D2191F"
          baseColor="#525252"
          intensity={1}
          style={{ marginTop: '2rem', width: 'auto' }}
        >
          VAPT Inquiry
        </SpecularButton>
      </div>
    </section>
  );
};

export default Experience;
