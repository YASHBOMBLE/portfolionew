import React from "react";
import "../styles/Skills.css";

// ─────────────────────────────────────────────
// Skills — grid of skill cards with icons.
// Edit the `skills` array to add/remove your own skills.
// Icons are from Tabler Icons (already loaded in index.html)
// ─────────────────────────────────────────────

const skills = [
  { name: "React", icon: "ti-brand-react" },
  { name: "Node.js", icon: "ti-brand-nodejs" },
  { name: "MongoDB", icon: "ti-leaf" },
  { name: "JavaScript", icon: "ti-brand-javascript" },
  { name: "HTML5", icon: "ti-brand-html5" },
  { name: "CSS3", icon: "ti-brand-css3" },
  { name: "Git", icon: "ti-brand-git" },
  { name: "Express", icon: "ti-server-2" },
];

function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">Technologies I work with</p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-card"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <i className={`ti ${skill.icon}`}></i>
              <p>{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
