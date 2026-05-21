import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#f7f5f2", minHeight: "100vh" }}>

      {/* ================= HERO ================= */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9 }}
        style={{
          background: "#1a1a1a",
          position: "relative",
          overflow: "hidden",
          padding: "7rem 2rem 5rem",
          textAlign: "center",
        }}
      >
        {/* Decorative rings */}
        {[500, 350, 200].map((size, i) => (
          <div key={i} style={{
            position: "absolute",
            width: `${size}px`, height: `${size}px`,
            borderRadius: "50%",
            border: `1px solid rgba(255,255,255,${0.04 - i * 0.01})`,
            top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none"
          }} />
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ position: "relative", zIndex: 1 }}
        >
          <span style={{
            fontSize: "0.72rem", letterSpacing: "0.28em",
            textTransform: "uppercase", color: "#6b6258",
            display: "block", marginBottom: "1rem"
          }}>
            Our Story
          </span>
          <h1 style={{
            color: "#fff",
            fontSize: "clamp(2.2rem, 6vw, 4rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            margin: 0,
            lineHeight: 1.1,
          }}>
            About ShopZone
          </h1>
          <p style={{
            color: "#6b6258",
            marginTop: "1.2rem",
            fontSize: "1.05rem",
            lineHeight: 1.75,
            maxWidth: "560px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
            We are committed to providing the best quality products at unbeatable prices.
            Secure payments, fast delivery, and top-notch customer service — always.
          </p>
        </motion.div>
      </motion.div>

      {/* ================= STATS BAR ================= */}
      <div style={{
        background: "#fff",
        borderBottom: "1px solid #edeae4",
      }}>
        <div style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "2.5rem 2rem",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1rem",
          textAlign: "center",
        }}>
          {[
            { value: "50K+", label: "Happy Customers" },
            { value: "5K+", label: "Products Listed" },
            { value: "99%", label: "Satisfaction Rate" },
          ].map(({ value, label }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, color: "#1a1a1a", letterSpacing: "-0.02em" }}>
                {value}
              </div>
              <div style={{ fontSize: "0.8rem", color: "#b5aa9a", marginTop: "0.3rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                {label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= MISSION & VISION ================= */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "5rem 2rem", display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {[
          {
            emoji: "🎯",
            title: "Our Mission",
            text: "Our mission is to make shopping easy, enjoyable, and reliable for everyone. We believe in quality, trust, and customer satisfaction above all else.",
          },
          {
            emoji: "🌟",
            title: "Our Vision",
            text: "To be the most trusted online store, where customers feel valued, supported, and confident in every purchase they make — today and always.",
          },
          {
            emoji: "💎",
            title: "Our Values",
            text: "Integrity, transparency, and excellence guide every decision we make. We put our customers first and hold ourselves to the highest standards.",
          },
        ].map(({ emoji, title, text }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            viewport={{ once: true }}
            style={{
              background: "#fff",
              borderRadius: "1.5rem",
              padding: "2.2rem",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              border: "1px solid #edeae4",
            }}
          >
            <div style={{
              width: "3.2rem", height: "3.2rem",
              background: "#f7f5f2",
              borderRadius: "1rem",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1.4rem",
              marginBottom: "1.2rem",
            }}>
              {emoji}
            </div>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#1a1a1a", margin: "0 0 0.6rem" }}>
              {title}
            </h2>
            <p style={{ color: "#7a7268", lineHeight: 1.75, fontSize: "0.93rem", margin: 0 }}>
              {text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ================= TEAM ================= */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{ background: "#1a1a1a", padding: "5rem 2rem" }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span style={{
              fontSize: "0.72rem", letterSpacing: "0.28em",
              textTransform: "uppercase", color: "#6b6258", display: "block", marginBottom: "0.6rem"
            }}>
              The People
            </span>
            <h2 style={{ color: "#fff", fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, margin: 0, letterSpacing: "-0.02em" }}>
              Meet Our Team
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.5rem",
          }}>
            {[
              { name: "Alice", role: "CEO & Founder" },
              { name: "Bob", role: "Head of Products" },
              { name: "Charlie", role: "Lead Designer" },
              { name: "Diana", role: "Customer Success" },
            ].map(({ name, role }, idx) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "1.4rem",
                  padding: "2rem 1.5rem",
                  textAlign: "center",
                  cursor: "default",
                  transition: "border-color 0.25s",
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}
              >
                <div style={{
                  width: "4rem", height: "4rem",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.4rem", fontWeight: 800, color: "#fff",
                  margin: "0 auto 1rem",
                  letterSpacing: "-0.01em",
                }}>
                  {name[0]}
                </div>
                <h3 style={{ color: "#fff", fontSize: "1rem", fontWeight: 700, margin: "0 0 0.25rem" }}>
                  {name}
                </h3>
                <p style={{ color: "#6b6258", fontSize: "0.8rem", margin: 0, letterSpacing: "0.04em" }}>
                  {role}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ================= BOTTOM CTA ================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        style={{ padding: "5rem 2rem", textAlign: "center" }}
      >
        <span style={{ fontSize: "0.72rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#b5aa9a", display: "block", marginBottom: "0.8rem" }}>
          Ready to shop?
        </span>
        <h2 style={{ fontSize: "clamp(1.5rem, 4vw, 2.2rem)", fontWeight: 800, color: "#1a1a1a", margin: "0 0 1rem", letterSpacing: "-0.02em" }}>
          Start your journey with us
        </h2>
        <p style={{ color: "#9a9186", fontSize: "0.95rem", marginBottom: "2rem", maxWidth: "400px", margin: "0 auto 2rem", lineHeight: 1.7 }}>
          Join thousands of happy customers and find exactly what you're looking for.
        </p>
        <a href="/products" style={{ textDecoration: "none" }}>
          <button style={{
            background: "#1a1a1a",
            color: "#fff",
            border: "none",
            padding: "0.9rem 2.5rem",
            borderRadius: "3rem",
            fontFamily: "inherit",
            fontSize: "0.95rem",
            fontWeight: 700,
            cursor: "pointer",
            letterSpacing: "0.03em",
            transition: "transform 0.2s, background 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#333"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#1a1a1a"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Browse Products →
          </button>
        </a>
      </motion.div>

    </div>
  );
};

export default About;