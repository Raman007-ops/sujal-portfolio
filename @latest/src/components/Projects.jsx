import React from 'react';
import { content } from '../data/content';
import { Globe, FileText } from 'lucide-react';
import SpecularButton from '../component/SpecularButton';
import ScrollReveal from '../component/ScrollReveal';
import './Projects.css';

const Projects = () => {
  const { projects } = content;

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
      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-header">
            <span className="section-divider"></span>
            <h2 className="font-display section-title">{projects.title}</h2>
          </div>

          <div className="projects-grid">
            {projects.items.map((project) => (
              <div key={project.id} className="project-card">
                <div>
                  <h3 className="font-display project-card-title">
                    {project.title}
                  </h3>

                  <p className="project-card-desc">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="project-tags">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="font-mono-tech project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.links.github && (
                      <a href={project.links.github} className="font-mono-tech project-link">
                        GitHub
                      </a>
                    )}
                    {project.links.demo && (
                      <a href={project.links.demo} className="font-mono-tech project-link">
                        Live Demo
                      </a>
                    )}
                    {project.links.writeup && (
                      <a href={project.links.writeup} className="font-mono-tech project-link">
                        Writeup
                      </a>
                    )}
                  </div>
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
              onClick={() => window.location.hash = '#contact'}
              style={{ marginTop: '2rem' }}
            >
              Get in Touch
            </SpecularButton>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
};

export default Projects;
