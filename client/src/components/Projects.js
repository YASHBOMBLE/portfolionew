import React, { useEffect, useState } from "react";
import api from "../api";
import "../styles/Projects.css";

// ─────────────────────────────────────────────
// Projects — fetches visible projects from the backend
// and displays them as animated cards.
// Projects are managed from the Admin Panel.
// ─────────────────────────────────────────────

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get("/projects");
        setProjects(res.data);
      } catch (err) {
        setError("Could not load projects right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">Things I've built recently</p>

        {loading && <p className="status-text">Loading projects...</p>}
        {error && <p className="status-text">{error}</p>}
        {!loading && !error && projects.length === 0 && (
          <p className="status-text">
            No projects added yet. Add some from the admin panel!
          </p>
        )}

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={project._id}
              className="project-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {project.image && (
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                </div>
              )}

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                {project.techStack?.length > 0 && (
                  <div className="tech-tags">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-links">
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noreferrer">
                      <i className="ti ti-brand-github"></i> Code
                    </a>
                  )}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer">
                      <i className="ti ti-external-link"></i> Live Demo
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
}

export default Projects;
