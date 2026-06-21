import React, { useState } from "react";
import api from "../api";
import "../styles/Contact.css";

// ─────────────────────────────────────────────
// Contact — the contact form. When submitted:
// 1. Sends data to backend (/api/contact)
// 2. Backend saves it + emails YOU + emails the VISITOR
// ─────────────────────────────────────────────

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null); // null | "loading" | "success" | "error"
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      await api.post("/contact", formData);
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Reset success message after a few seconds
      setTimeout(() => setStatus(null), 5000);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Have a project in mind? Let's talk about it.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What's this about?"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary submit-btn" disabled={status === "loading"}>
            {status === "loading" ? (
              <>
                <span className="btn-spinner"></span> Sending...
              </>
            ) : (
              <>
                <i className="ti ti-send"></i> Send Message
              </>
            )}
          </button>

          {/* Success message */}
          {status === "success" && (
            <p className="form-feedback success">
              <i className="ti ti-check"></i> Message sent! Check your email
              for confirmation — I'll get back to you soon.
            </p>
          )}

          {/* Error message */}
          {status === "error" && (
            <p className="form-feedback error">
              <i className="ti ti-alert-circle"></i> {errorMsg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
