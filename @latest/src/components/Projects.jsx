import { content } from '../data/content';
import './Projects.css';

const Projects = () => {
  const { projects } = content;

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-divider"></span>
          <h2 className="font-display section-title">{projects.title}</h2>
        </div>

        <div className="projects-index">
          {projects.items.map((project) => (
            <div key={project.id} className="project-row">
              <div className="project-info">
                <h3 className="font-display project-row-title">
                  {project.title}
                </h3>
                <div className="project-meta">
                  {project.tags && project.tags.length > 0 && (
                    <span className="project-tags">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="project-tag">
                          {tag}
                        </span>
                      ))}
                    </span>
                  )}
                  <span className="project-year">
                    {project.id && project.id.startsWith('0')
                      ? project.id.replace('0', '')
                      : project.id}
                  </span>
                </div>
              </div>

              <div className="project-actions">
                {project.links.github && project.links.github !== '#' && (
                  <a href={project.links.github} className="font-mono-tech project-link">
                    GitHub
                  </a>
                )}
                {project.links.demo && project.links.demo !== '#' && (
                  <a href={project.links.demo} className="font-mono-tech project-link">
                    Live Demo
                  </a>
                )}
                {project.links.writeup && project.links.writeup !== '#' && (
                  <a href={project.links.writeup} className="font-mono-tech project-link">
                    Writeup
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;