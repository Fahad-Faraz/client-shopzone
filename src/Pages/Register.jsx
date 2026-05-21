import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Register = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("token")) navigate("/");
  }, [navigate]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://shopzone-ebon-xi.vercel.app/register",
         { name, email: email.toLowerCase(), password, phone });
      toast.success(res.data.message);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Error");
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
      <div style={{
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
      className="left-panel"
      >
        {/* Decorative circles */}
        <div style={{
          position: "absolute", width: "420px", height: "420px",
          borderRadius: "50%", border: "1px solid rgba(255,255,255,0.07)",
          top: "-80px", right: "-80px"
        }} />
        <div style={{
          position: "absolute", width: "280px", height: "280px",
          borderRadius: "50%", border: "1px solid rgba(255,255,255,0.05)",
          bottom: "60px", left: "-60px"
        }} />
        <div style={{
          position: "absolute", width: "160px", height: "160px",
          borderRadius: "50%", background: "rgba(255,255,255,0.03)",
          top: "40%", left: "30%"
        }} />

        <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
          <div style={{ fontSize: "2.8rem", marginBottom: "1rem" }}>🛍️</div>
          <h2 style={{
            color: "#fff", fontSize: "2rem", fontWeight: 800,
            lineHeight: 1.2, letterSpacing: "-0.02em"
          }}>
            Join ShopZone
          </h2>
          <p style={{ color: "#6b6258", marginTop: "1rem", lineHeight: 1.7, fontSize: "0.95rem", maxWidth: "280px" }}>
            Discover curated products, exclusive deals, and a seamless shopping experience.
          </p>

          <div style={{ marginTop: "2.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            {["Free & fast delivery", "Secure checkout", "24/7 support"].map((f, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{
                  width: "1.4rem", height: "1.4rem", borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)", display: "flex",
                  alignItems: "center", justifyContent: "center", fontSize: "0.7rem"
                }}>✓</div>
                <span style={{ color: "#a0998a", fontSize: "0.88rem" }}>{f}</span>
              </div>
            ))}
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
              Create your account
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
            <Link to="/login" style={{ flex: 1, textDecoration: "none" }}>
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
                Login
              </button>
            </Link>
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
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { placeholder: "Full Name", setter: setName, type: "text" },
              { placeholder: "Email Address", setter: setEmail, type: "email" },
              { placeholder: "Phone Number", setter: setPhone, type: "tel" },
              { placeholder: "Password", setter: setPassword, type: "password" },
            ].map(({ placeholder, setter, type }) => (
              <div key={placeholder} style={{ position: "relative" }}>
                <input
                  type={type}
                  placeholder={placeholder}
                  required
                  onChange={e => setter(e.target.value)}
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
              </div>
            ))}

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
                marginTop: "0.4rem",
                letterSpacing: "0.03em",
                transition: "background 0.2s, transform 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#333"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#1a1a1a"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              Create Account
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: "1.5rem", color: "#9a9186", fontSize: "0.88rem" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#1a1a1a", fontWeight: 700, textDecoration: "none" }}>
              Login
            </Link>
          </p>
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

export default Register;