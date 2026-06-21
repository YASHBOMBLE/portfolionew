import React, { useEffect, useState } from "react";
import api from "../api";
import AdminSidebar from "./AdminSidebar";
import "../styles/admin.css";

// ─────────────────────────────────────────────
// AdminProjects — full CRUD interface for projects.
// Admin can: add, edit, delete, and toggle visibility.
// ─────────────────────────────────────────────

const emptyForm = {
  title: "",
  description: "",
  image: "",
  techStack: "", // entered as comma-separated string, converted to array on submit
  githubLink: "",
  liveLink: "",
  isVisible: true,
  order: 0,
};

function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null); // null = adding new, otherwise editing
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // ── Fetch all projects (including hidden ones) ──
  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects/all");
      setProjects(res.data);
    } catch (err) {
      console.error("Failed to fetch projects", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // ── Open modal to ADD a new project ──
  const openAddModal = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setError("");
    setShowModal(true);
  };

  // ── Open modal to EDIT an existing project ──
  const openEditModal = (project) => {
    setEditingId(project._id);
    setFormData({
      title: project.title,
      description: project.description,
      image: project.image || "",
      techStack: project.techStack?.join(", ") || "",
      githubLink: project.githubLink || "",
      liveLink: project.liveLink || "",
      isVisible: project.isVisible,
      order: project.order || 0,
    });
    setError("");
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // ── Submit form (works for both add + edit) ──
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    // Convert comma-separated tech stack string into an array
    const payload = {
      ...formData,
      techStack: formData.techStack
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0),
      order: Number(formData.order) || 0,
    };

    try {
      if (editingId) {
        await api.put(`/projects/${editingId}`, payload);
      } else {
        await api.post("/projects", payload);
      }
      await fetchProjects();
      setShowModal(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save project.");
    } finally {
      setSaving(false);
    }
  };

  // ── Delete a project ──
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project? This cannot be undone.")) return;

    try {
      await api.delete(`/projects/${id}`);
      setProjects(projects.filter((p) => p._id !== id));
    } catch (err) {
      alert("Failed to delete project.");
    }
  };

  // ── Quickly toggle visibility on/off ──
  const toggleVisibility = async (project) => {
    try {
      const res = await api.put(`/projects/${project._id}`, {
        isVisible: !project.isVisible,
      });
      setProjects(
        projects.map((p) => (p._id === project._id ? res.data : p))
      );
    } catch (err) {
      alert("Failed to update visibility.");
    }
  };

  return (
    <div className="admin-wrapper">
      <AdminSidebar />

      <main className="admin-main">
        <div className="admin-header">
          <h1>Projects</h1>
          <button className="btn-admin primary" onClick={openAddModal}>
            <i className="ti ti-plus"></i> Add Project
          </button>
        </div>

        {loading ? (
          <p style={{ color: "var(--color-text-muted)" }}>Loading...</p>
        ) : projects.length === 0 ? (
          <div className="admin-table-wrap">
            <div className="empty-state">
              No projects yet. Click "Add Project" to create your first one.
            </div>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Tech Stack</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project._id}>
                    <td>{project.title}</td>
                    <td>{project.techStack?.join(", ") || "—"}</td>
                    <td>
                      <span
                        className={`badge ${project.isVisible ? "visible" : "hidden"}`}
                        style={{ cursor: "pointer" }}
                        onClick={() => toggleVisibility(project)}
                        title="Click to toggle visibility"
                      >
                        {project.isVisible ? "Visible" : "Hidden"}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="icon-btn"
                          onClick={() => openEditModal(project)}
                          aria-label="Edit"
                        >
                          <i className="ti ti-edit"></i>
                        </button>
                        <button
                          className="icon-btn delete"
                          onClick={() => handleDelete(project._id)}
                          aria-label="Delete"
                        >
                          <i className="ti ti-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* ── Add/Edit Modal ──────────────────────── */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>{editingId ? "Edit Project" : "Add New Project"}</h2>

            {error && <div className="error-banner">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="admin-form-group">
                <label>Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="admin-form-group">
                <label>Image URL</label>
                <input
                  type="text"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </div>

              <div className="admin-form-group">
                <label>Tech Stack (comma-separated)</label>
                <input
                  type="text"
                  name="techStack"
                  value={formData.techStack}
                  onChange={handleChange}
                  placeholder="React, Node.js, MongoDB"
                />
              </div>

              <div className="admin-form-group">
                <label>GitHub Link</label>
                <input
                  type="text"
                  name="githubLink"
                  value={formData.githubLink}
                  onChange={handleChange}
                  placeholder="https://github.com/..."
                />
              </div>

              <div className="admin-form-group">
                <label>Live Demo Link</label>
                <input
                  type="text"
                  name="liveLink"
                  value={formData.liveLink}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </div>

              <div className="admin-form-group">
                <label>Display Order (lower = shown first)</label>
                <input
                  type="number"
                  name="order"
                  value={formData.order}
                  onChange={handleChange}
                />
              </div>

              <div className="checkbox-row">
                <input
                  type="checkbox"
                  id="isVisible"
                  name="isVisible"
                  checked={formData.isVisible}
                  onChange={handleChange}
                />
                <label htmlFor="isVisible" style={{ margin: 0 }}>
                  Show on website
                </label>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-admin secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-admin primary" disabled={saving}>
                  {saving ? "Saving..." : editingId ? "Save Changes" : "Add Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProjects;
