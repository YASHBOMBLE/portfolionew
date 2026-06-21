import React from "react";
import "../styles/Hero.css";

// ─────────────────────────────────────────────
// Hero — the big animated intro section at the top.
// Customize the name, role, and intro text below.
// ─────────────────────────────────────────────

function Hero() {
  return (
    <section id="home" className="hero">
      {/* Decorative animated blobs in the background */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>

      <div className="container hero-inner">
        <p className="hero-greeting fade-in delay-1">Hi, my name is</p>

        <h1 className="hero-name fade-in delay-2">
          Your Name<span className="dot">.</span>
        </h1>

        <h2 className="hero-role fade-in delay-3">
          I build things for the web.
        </h2>

        <p className="hero-desc fade-in delay-4">
          I'm a full-stack developer specializing in building exceptional
          digital experiences. Currently focused on creating accessible,
          human-centered products using React and Node.js.
        </p>

        <div className="hero-actions fade-in delay-5">
          <a href="#projects" className="btn btn-primary">
            View My Work
          </a>
          <a href="#contact" className="btn btn-outline">
            Get In Touch
          </a>
        </div>

        <div className="hero-socials fade-in delay-6">
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
            <i className="ti ti-brand-github"></i>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <i className="ti ti-brand-linkedin"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
            <i className="ti ti-brand-twitter"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
