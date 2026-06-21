import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ─────────────────────────────────────────────
// AdminSidebar — navigation menu shown on every admin page
// ─────────────────────────────────────────────

function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const links = [
    { label: "Dashboard", path: "/admin", icon: "ti-layout-dashboard" },
    { label: "Projects", path: "/admin/projects", icon: "ti-briefcase" },
    { label: "Messages", path: "/admin/messages", icon: "ti-mail" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <aside className="admin-sidebar">
      <h2>
        Admin<span>.</span>
      </h2>

      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={`sidebar-link ${location.pathname === link.path ? "active" : ""}`}
        >
          <i className={`ti ${link.icon}`}></i>
          {link.label}
        </Link>
      ))}

      <button className="logout-btn" onClick={handleLogout}>
        <i className="ti ti-logout"></i>
        Logout
      </button>
    </aside>
  );
}

export default AdminSidebar;
