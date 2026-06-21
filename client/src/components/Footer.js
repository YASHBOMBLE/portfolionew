import React from "react";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
        <a href="/admin/login" className="admin-link">
          Admin Login
        </a>
      </div>
    </footer>
  );
}

export default Footer;
