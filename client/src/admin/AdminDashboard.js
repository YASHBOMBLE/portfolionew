import React, { useEffect, useState } from "react";
import api from "../api";
import AdminSidebar from "./AdminSidebar";
import "../styles/admin.css";

// ─────────────────────────────────────────────
// AdminDashboard — overview page showing quick stats:
// total projects, visible projects, and unread messages
// ─────────────────────────────────────────────

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    visibleProjects: 0,
    unreadMessages: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projectsRes, messagesRes] = await Promise.all([
          api.get("/projects/all"),
          api.get("/contact"),
        ]);

        const projects = projectsRes.data;
        const messages = messagesRes.data;

        setStats({
          totalProjects: projects.length,
          visibleProjects: projects.filter((p) => p.isVisible).length,
          unreadMessages: messages.filter((m) => !m.isRead).length,
        });
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="admin-wrapper">
      <AdminSidebar />

      <main className="admin-main">
        <div className="admin-header">
          <h1>Dashboard</h1>
        </div>

        {loading ? (
          <p style={{ color: "var(--color-text-muted)" }}>Loading stats...</p>
        ) : (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple">
                <i className="ti ti-briefcase"></i>
              </div>
              <div>
                <div className="stat-number">{stats.totalProjects}</div>
                <div className="stat-label">Total Projects</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">
                <i className="ti ti-eye"></i>
              </div>
              <div>
                <div className="stat-number">{stats.visibleProjects}</div>
                <div className="stat-label">Visible on Website</div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">
                <i className="ti ti-mail"></i>
              </div>
              <div>
                <div className="stat-number">{stats.unreadMessages}</div>
                <div className="stat-label">Unread Messages</div>
              </div>
            </div>
          </div>
        )}

        <p style={{ color: "var(--color-text-muted)", fontSize: "0.88rem" }}>
          Use the sidebar to manage your projects or view contact messages.
        </p>
      </main>
    </div>
  );
}

export default AdminDashboard;
