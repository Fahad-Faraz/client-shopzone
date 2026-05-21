import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("token")) navigate("/");
  }, [navigate]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://shopzone-ebon-xi.vercel.app/login", { email, password });

      localStorage.setItem("token", res.data.token || "token123");
      localStorage.setItem("role", res.data.role || "user");

      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      } else {
        localStorage.removeItem("user");
      }

      toast.success(res.data.message);

      if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f7f5f2",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      display: "flex",
      alignItems: "stretch",
    }}>

      {/* Left decorative panel */}
      <div
        className="left-panel"
        style={{
          display: "none",
          flex: 1,
          background: "#1a1a1a",
          position: "relative",
          overflow: "hidden",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          padding: "3rem",
        }}
      >
        {/* Decorative elements */}
        <div style={{
          position: "absolute", width: "500px", height: "500px",
          borderRadius: "50%", border: "1px solid rgba(255,255,255,0.05)",
          top: "-120px", left: "-120px"
        }} />
        <div style={{
          position: "absolute", width: "300px", height: "300px",
          borderRadius: "50%", border: "1px solid rgba(255,255,255,0.06)",
          bottom: "40px", right: "-60px"
        }} />
        <div style={{
          position: "absolute",
          bottom: 0, left: 0, right: 0, height: "200px",
          background: "linear-gradient(to top, rgba(255,255,255,0.02), transparent)"
        }} />

        <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1.2rem" }}>👋</div>
          <h2 style={{
            color: "#fff", fontSize: "2.1rem", fontWeight: 800,
            lineHeight: 1.2, letterSpacing: "-0.02em"
          }}>
            Welcome Back
          </h2>
          <p style={{ color: "#6b6258", marginTop: "1rem", lineHeight: 1.7, fontSize: "0.95rem", maxWidth: "270px" }}>
            Sign in to access your orders, wishlist, and exclusive member deals.
          </p>

          {/* Testimonial */}
          <div style={{
            marginTop: "3rem",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "1.2rem",
            padding: "1.4rem",
            maxWidth: "300px",
            textAlign: "left"
          }}>
            <p style={{ color: "#a0998a", fontSize: "0.88rem", lineHeight: 1.7, fontStyle: "italic" }}>
              "Best shopping experience I've had. Fast delivery and great quality products."
            </p>
            <div style={{ marginTop: "0.8rem", display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <div style={{
                width: "2rem", height: "2rem", borderRadius: "50%",
                background: "rgba(255,255,255,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "0.8rem", color: "#fff"
              }}>A</div>
              <span style={{ color: "#6b6258", fontSize: "0.8rem" }}>Ayesha K. — Verified Buyer</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1.5rem",
        minHeight: "100vh",
      }}>
        <div style={{ width: "100%", maxWidth: "420px" }}>

          {/* Logo */}
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🛍️</div>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#1a1a1a", letterSpacing: "-0.02em", margin: 0 }}>
              ShopZone
            </h1>
            <p style={{ color: "#a0998a", fontSize: "0.85rem", marginTop: "0.3rem" }}>
              Sign in to your account
            </p>
          </div>

          {/* Toggle tabs */}
          <div style={{
            display: "flex",
            background: "#edeae4",
            borderRadius: "1rem",
            padding: "0.3rem",
            marginBottom: "2rem",
          }}>
            <button style={{
              flex: 1,
              padding: "0.65rem",
              borderRadius: "0.75rem",
              border: "none",
              background: "#1a1a1a",
              color: "#fff",
              fontFamily: "inherit",
              fontSize: "0.9rem",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 2px 10px rgba(0,0,0,0.18)",
            }}>
              Login
            </button>
            <Link to="/register" style={{ flex: 1, textDecoration: "none" }}>
              <button style={{
                width: "100%",
                padding: "0.65rem",
                borderRadius: "0.75rem",
                border: "none",
                background: "transparent",
                color: "#9a9186",
                fontFamily: "inherit",
                fontSize: "0.9rem",
                fontWeight: 600,
                cursor: "pointer",
              }}>
                Sign Up
              </button>
            </Link>
          </div>

          {/* Form */}
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <input
              type="email"
              placeholder="Email Address"
              required
              onChange={e => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "0.9rem 1.1rem",
                border: "1.5px solid #e5e0d8",
                borderRadius: "0.9rem",
                background: "#fff",
                fontFamily: "inherit",
                fontSize: "0.92rem",
                color: "#1a1a1a",
                outline: "none",
                transition: "border-color 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={e => e.target.style.borderColor = "#1a1a1a"}
              onBlur={e => e.target.style.borderColor = "#e5e0d8"}
            />

            <input
              type="password"
              placeholder="Password"
              required
              onChange={e => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "0.9rem 1.1rem",
                border: "1.5px solid #e5e0d8",
                borderRadius: "0.9rem",
                background: "#fff",
                fontFamily: "inherit",
                fontSize: "0.92rem",
                color: "#1a1a1a",
                outline: "none",
                transition: "border-color 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={e => e.target.style.borderColor = "#1a1a1a"}
              onBlur={e => e.target.style.borderColor = "#e5e0d8"}
            />

            <div style={{ textAlign: "right", marginTop: "-0.4rem" }}>
              <a href="#" style={{ color: "#9a9186", fontSize: "0.82rem", textDecoration: "none" }}>
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "0.95rem",
                background: "#1a1a1a",
                color: "#fff",
                border: "none",
                borderRadius: "0.9rem",
                fontFamily: "inherit",
                fontSize: "0.95rem",
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.03em",
                transition: "background 0.2s, transform 0.15s",
                marginTop: "0.2rem",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#333"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#1a1a1a"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              Sign In
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: "1.5rem", color: "#9a9186", fontSize: "0.88rem" }}>
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "#1a1a1a", fontWeight: 700, textDecoration: "none" }}>
              Sign Up
            </Link>
          </p>

          {/* Trust badges */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "1.5rem",
            marginTop: "2.5rem",
            paddingTop: "2rem",
            borderTop: "1px solid #e5e0d8"
          }}>
            {[["🔒", "Secure"], ["⚡", "Fast"], ["✓", "Trusted"]].map(([icon, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "1.1rem" }}>{icon}</div>
                <div style={{ fontSize: "0.72rem", color: "#b5aa9a", marginTop: "0.2rem", letterSpacing: "0.06em" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .left-panel { display: flex !important; }
        }
      `}</style>
    </div>
  );
};

export default Login;