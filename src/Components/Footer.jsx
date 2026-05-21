import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={{
      background: "#111110",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#6b6258",
    }}>

      {/* Top section */}
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "4rem 2rem 3rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "3rem",
      }}>

        {/* Brand + Newsletter */}
        <div>
          <div style={{ marginBottom: "1rem" }}>
            <span style={{ fontSize: "1.5rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>
              Shop<span style={{ color: "#c8a97e" }}>Zone</span>
            </span>
          </div>
          <p style={{ fontSize: "0.85rem", lineHeight: 1.8, marginBottom: "1.5rem", color: "#5a5248", maxWidth: "240px" }}>
            Your one-stop shop for quality products at the best prices. Secure payments & fast delivery.
          </p>
          {/* Newsletter */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#4a4540" }}>
              Newsletter
            </span>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <input
                type="email"
                placeholder="Your email"
                style={{
                  flex: 1,
                  padding: "0.6rem 0.9rem",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "0.6rem",
                  color: "#fff",
                  fontFamily: "inherit",
                  fontSize: "0.8rem",
                  outline: "none",
                  minWidth: 0,
                }}
                onFocus={e => e.target.style.borderColor = "rgba(200,169,126,0.5)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
              <button style={{
                background: "#c8a97e",
                color: "#1a1a1a",
                border: "none",
                padding: "0.6rem 0.9rem",
                borderRadius: "0.6rem",
                fontFamily: "inherit",
                fontSize: "0.78rem",
                fontWeight: 700,
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "opacity 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                onMouseLeave={e => e.currentTarget.style.opacity = "1"}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#4a4540", marginBottom: "1.2rem", fontWeight: 600 }}>
            Quick Links
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            {[
              { to: "/", label: "Home" },
              { to: "/products", label: "Products" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  style={{ color: "#6b6258", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#c8a97e"}
                  onMouseLeave={e => e.target.style.color = "#6b6258"}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#4a4540", marginBottom: "1.2rem", fontWeight: 600 }}>
            Categories
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            {[
              { to: "/products?category=shoes", label: "Shoes" },
              { to: "/products?category=clothes", label: "Clothes" },
              { to: "/products?category=electronics", label: "Electronics" },
              { to: "/products?category=accessories", label: "Accessories" },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  style={{ color: "#6b6258", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#c8a97e"}
                  onMouseLeave={e => e.target.style.color = "#6b6258"}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + Social */}
        <div>
          <h3 style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#4a4540", marginBottom: "1.2rem", fontWeight: 600 }}>
            Contact Us
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {[
              { icon: <FaMapMarkerAlt size={12} />, text: "123 Main Street, Karachi, Pakistan" },
              { icon: <FaPhoneAlt size={12} />, text: "+92 300 1234567" },
              { icon: <FaEnvelope size={12} />, text: "support@shopzone.com" },
            ].map(({ icon, text }, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", fontSize: "0.85rem", color: "#5a5248" }}>
                <span style={{ color: "#c8a97e", marginTop: "2px", flexShrink: 0 }}>{icon}</span>
                {text}
              </li>
            ))}
          </ul>

          {/* Social */}
          <div style={{ display: "flex", gap: "0.6rem", marginTop: "1.4rem" }}>
            {[
              { icon: <FaFacebookF size={13} />, href: "#" },
              { icon: <FaTwitter size={13} />, href: "#" },
              { icon: <FaInstagram size={13} />, href: "#" },
              { icon: <FaLinkedinIn size={13} />, href: "#" },
            ].map(({ icon, href }, i) => (
              <a
                key={i}
                href={href}
                style={{
                  width: "2.2rem", height: "2.2rem",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#6b6258",
                  transition: "all 0.2s",
                  textDecoration: "none",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "#c8a97e";
                  e.currentTarget.style.color = "#1a1a1a";
                  e.currentTarget.style.borderColor = "#c8a97e";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.color = "#6b6258";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }} />

      {/* Bottom bar */}
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "1.2rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "0.5rem",
      }}>
        <span style={{ fontSize: "0.8rem", color: "#3a3530" }}>
          © {new Date().getFullYear()} <span style={{ color: "#5a5248" }}>ShopZone</span>. All rights reserved.
        </span>
        <span style={{ fontSize: "0.78rem", color: "#3a3530" }}>
          Made with ♥ in Pakistan
        </span>
      </div>
    </footer>
  );
};

export default Footer;