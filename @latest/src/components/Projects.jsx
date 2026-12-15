import React from 'react';
import { content } from '../data/content';
import { ExternalLink, Globe, FileText } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const { projects } = content;

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="projects-header-row">
          <div className="section-header">
            <span className="font-mono-tech section-number">{projects.number}</span>
            <span className="section-divider"></span>
            <h2 className="font-display section-title">{projects.title}</h2>
          </div>
          <span className="font-mono-tech projects-header-tag">FEATURED TECHNICAL WORK</span>
        </div>

        <div className="projects-grid">
          {projects.items.map((project) => (
            <div key={project.id} className="project-card">
              <div>
                <div className="project-card-top">
                  <span className="font-mono-tech project-card-id">{project.id}</span>
                  <span className="font-mono-tech project-card-badge">
                    LAB / CASE STUDY
                  </span>
                </div>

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
                      <Globe size={14} /> GitHub
                    </a>
                  )}
                  {project.links.demo && (
                    <a href={project.links.demo} className="font-mono-tech project-link">
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                  {project.links.writeup && (
                    <a href={project.links.writeup} className="font-mono-tech project-link">
                      <FileText size={14} /> Writeup
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
