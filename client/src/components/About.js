import React from "react";
import "../styles/About.css";

// ─────────────────────────────────────────────
// About — short bio section with a photo placeholder.
// Customize the text and replace the image URL.
// ─────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">A quick introduction</p>

        <div className="about-grid">
          <div className="about-image-wrap">
            <div className="about-image-border">
              <img
                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop"
                alt="Profile"
              />
            </div>
          </div>

          <div className="about-text">
            <p>
              Hello! I'm a passionate full-stack developer with a love for
              building clean, efficient, and user-friendly web applications.
              My journey into web development started a few years ago, and
              since then I've worked on a variety of projects ranging from
              small business websites to complex web applications.
            </p>
            <p>
              I enjoy turning complex problems into simple, beautiful, and
              intuitive designs. When I'm not coding, you can find me
              exploring new technologies, contributing to open source, or
              learning something new.
            </p>

            <div className="about-info">
              <div>
                <span className="info-label">Name:</span>
                <span>Your Name</span>
              </div>
              <div>
                <span className="info-label">Email:</span>
                <span>you@example.com</span>
              </div>
              <div>
                <span className="info-label">Location:</span>
                <span>Your City, Country</span>
              </div>
              <div>
                <span className="info-label">Availability:</span>
                <span>Open to opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
