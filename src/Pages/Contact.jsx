import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#f7f5f2", minHeight: "100vh" }}>

      {/* ================= HERO ================= */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "#1a1a1a",
          position: "relative",
          overflow: "hidden",
          padding: "7rem 2rem 5rem",
          textAlign: "center",
        }}
      >
        {/* Decorative rings */}
        {[460, 310, 170].map((size, i) => (
          <div key={i} style={{
            position: "absolute",
            width: `${size}px`, height: `${size}px`,
            borderRadius: "50%",
            border: `1px solid rgba(255,255,255,${0.04 - i * 0.01})`,
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }} />
        ))}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ position: "relative", zIndex: 1 }}
        >
          <span style={{
            fontSize: "0.72rem", letterSpacing: "0.28em",
            textTransform: "uppercase", color: "#6b6258",
            display: "block", marginBottom: "0.8rem",
          }}>
            Get In Touch
          </span>
          <h1 style={{
            color: "#fff",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            margin: "0 0 1rem",
            lineHeight: 1.1,
          }}>
            Contact Us
          </h1>
          <p style={{
            color: "#6b6258",
            fontSize: "1rem",
            maxWidth: "480px",
            margin: "0 auto",
            lineHeight: 1.8,
          }}>
            We'd love to hear from you. Fill out the form or reach us through our contact details below.
          </p>
        </motion.div>
      </motion.div>

      {/* ================= MAIN CONTENT ================= */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "4rem 1.5rem 5rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          alignItems: "start",
        }}>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
          >
            <div style={{ marginBottom: "0.8rem" }}>
              <span style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#b5aa9a" }}>
                Reach Us
              </span>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#1a1a1a", margin: "0.3rem 0 0", letterSpacing: "-0.01em" }}>
                Let's Talk
              </h2>
            </div>

            {[
              { icon: <FaMapMarkerAlt size={15} />, label: "Address", value: "123 Main Street, Karachi, Pakistan" },
              { icon: <FaPhoneAlt size={15} />, label: "Phone", value: "+92 300 1234567" },
              { icon: <FaEnvelope size={15} />, label: "Email", value: "support@shopzone.com" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                viewport={{ once: true }}
                whileHover={{ x: 4 }}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  background: "#fff",
                  borderRadius: "1.2rem",
                  padding: "1.2rem 1.3rem",
                  border: "1px solid #edeae4",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                  cursor: "default",
                }}
              >
                <div style={{
                  width: "2.6rem", height: "2.6rem",
                  borderRadius: "0.8rem",
                  background: "#f7f5f2",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#c8a97e",
                  flexShrink: 0,
                }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: "0.68rem", color: "#b5aa9a", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.25rem" }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: "0.88rem", color: "#1a1a1a", fontWeight: 500 }}>
                    {item.value}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Hours card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              style={{
                background: "#1a1a1a",
                borderRadius: "1.2rem",
                padding: "1.4rem",
                marginTop: "0.4rem",
              }}
            >
              <div style={{ fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#6b6258", marginBottom: "0.8rem" }}>
                Business Hours
              </div>
              {[
                ["Mon – Fri", "9:00 AM – 6:00 PM"],
                ["Saturday", "10:00 AM – 4:00 PM"],
                ["Sunday", "Closed"],
              ].map(([day, time]) => (
                <div key={day} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                  <span style={{ fontSize: "0.82rem", color: "#6b6258" }}>{day}</span>
                  <span style={{ fontSize: "0.82rem", color: time === "Closed" ? "#5a5248" : "#c8a97e", fontWeight: 600 }}>{time}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            style={{
              background: "#fff",
              borderRadius: "1.5rem",
              padding: "2.2rem",
              border: "1px solid #edeae4",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
          >
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#b5aa9a" }}>
              Send a Message
            </span>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#1a1a1a", margin: "0.3rem 0 1.5rem", letterSpacing: "-0.01em" }}>
              Write to Us
            </h2>

            <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }} onSubmit={handleSubmit}>
              {[
                { name: "name", placeholder: "Your Name", type: "text" },
                { name: "email", placeholder: "Email Address", type: "email" },
              ].map((field) => (
                <input
                  key={field.name}
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "0.9rem 1.1rem",
                    border: "1.5px solid #e5e0d8",
                    borderRadius: "0.9rem",
                    background: "#faf9f7",
                    fontFamily: "inherit",
                    fontSize: "0.9rem",
                    color: "#1a1a1a",
                    outline: "none",
                    transition: "border-color 0.2s",
                    boxSizing: "border-box",
                  }}
                  onFocus={e => e.target.style.borderColor = "#1a1a1a"}
                  onBlur={e => e.target.style.borderColor = "#e5e0d8"}
                />
              ))}

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows={5}
                required
                style={{
                  width: "100%",
                  padding: "0.9rem 1.1rem",
                  border: "1.5px solid #e5e0d8",
                  borderRadius: "0.9rem",
                  background: "#faf9f7",
                  fontFamily: "inherit",
                  fontSize: "0.9rem",
                  color: "#1a1a1a",
                  outline: "none",
                  resize: "none",
                  transition: "border-color 0.2s",
                  boxSizing: "border-box",
                }}
                onFocus={e => e.target.style.borderColor = "#1a1a1a"}
                onBlur={e => e.target.style.borderColor = "#e5e0d8"}
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: "#1a1a1a",
                  color: "#fff",
                  padding: "0.95rem",
                  border: "none",
                  borderRadius: "0.9rem",
                  fontFamily: "inherit",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: "0.03em",
                  marginTop: "0.3rem",
                }}
              >
                Send Message →
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;