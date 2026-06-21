import React, { useEffect, useState } from "react";
import api from "../api";
import AdminSidebar from "./AdminSidebar";
import "../styles/admin.css";

// ─────────────────────────────────────────────
// AdminMessages — view all contact form submissions.
// Admin can mark messages as read or delete them.
// ─────────────────────────────────────────────

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null); // for viewing full message

  const fetchMessages = async () => {
    try {
      const res = await api.get("/contact");
      setMessages(res.data);
    } catch (err) {
      console.error("Failed to fetch messages", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // ── Open a message and mark it as read ──
  const openMessage = async (message) => {
    setSelectedMessage(message);

    if (!message.isRead) {
      try {
        const res = await api.put(`/contact/${message._id}/read`);
        setMessages(
          messages.map((m) => (m._id === message._id ? res.data : m))
        );
      } catch (err) {
        console.error("Failed to mark as read", err);
      }
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message?")) return;

    try {
      await api.delete(`/contact/${id}`);
      setMessages(messages.filter((m) => m._id !== id));
      if (selectedMessage?._id === id) setSelectedMessage(null);
    } catch (err) {
      alert("Failed to delete message.");
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString();
  };

  return (
    <div className="admin-wrapper">
      <AdminSidebar />

      <main className="admin-main">
        <div className="admin-header">
          <h1>Messages</h1>
        </div>

        {loading ? (
          <p style={{ color: "var(--color-text-muted)" }}>Loading...</p>
        ) : messages.length === 0 ? (
          <div className="admin-table-wrap">
            <div className="empty-state">
              No messages yet. They'll appear here when someone contacts you.
            </div>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>From</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((msg) => (
                  <tr key={msg._id}>
                    <td>
                      <strong>{msg.name}</strong>
                      <br />
                      <span style={{ color: "var(--color-text-muted)", fontSize: "0.8rem" }}>
                        {msg.email}
                      </span>
                    </td>
                    <td>{msg.subject || "No subject"}</td>
                    <td style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                      {formatDate(msg.createdAt)}
                    </td>
                    <td>
                      <span className={`badge ${msg.isRead ? "read" : "unread"}`}>
                        {msg.isRead ? "Read" : "Unread"}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="icon-btn"
                          onClick={() => openMessage(msg)}
                          aria-label="View"
                        >
                          <i className="ti ti-eye"></i>
                        </button>
                        <button
                          className="icon-btn delete"
                          onClick={() => handleDelete(msg._id)}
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

      {/* ── View Message Modal ──────────────────── */}
      {selectedMessage && (
        <div className="modal-overlay" onClick={() => setSelectedMessage(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedMessage.subject || "No subject"}</h2>

            <div style={{ marginBottom: "1rem", fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
              <p><strong style={{ color: "var(--color-text)" }}>From:</strong> {selectedMessage.name} ({selectedMessage.email})</p>
              <p><strong style={{ color: "var(--color-text)" }}>Date:</strong> {formatDate(selectedMessage.createdAt)}</p>
            </div>

            <div style={{
              background: "var(--color-bg-light)",
              padding: "1rem",
              borderRadius: "8px",
              fontSize: "0.92rem",
              lineHeight: "1.7",
              whiteSpace: "pre-wrap"
            }}>
              {selectedMessage.message}
            </div>

            <div className="modal-actions">
              <button className="btn-admin secondary" onClick={() => setSelectedMessage(null)}>
                Close
              </button>
              <a
                href={`mailto:${selectedMessage.email}`}
                className="btn-admin primary"
                style={{ textDecoration: "none" }}
              >
                <i className="ti ti-mail"></i> Reply via Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminMessages;
