"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const words = ["Data Analytics", "Business Intelligence", "Product Analysis", "Predictive Modeling"];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const target = words[wordIndex];

    if (typing) {
      if (displayed.length < target.length) {
        timeout = setTimeout(() => {
          setDisplayed(target.slice(0, displayed.length + 1));
        }, 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 30);
      } else {
        setWordIndex((i) => (i + 1) % words.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, wordIndex]);

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingTop: "80px" }}
    >
      {/* Hero glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(0,245,255,0.04) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-6"
        >
          {/* Status badge */}
          <motion.div variants={itemVariants}>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                background: "rgba(0,245,255,0.05)",
                border: "1px solid rgba(0,245,255,0.15)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: "#00f5ff",
                  boxShadow: "0 0 8px rgba(0,245,255,0.8)",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.7rem",
                  letterSpacing: "0.15em",
                  color: "#00f5ff",
                }}
              >
                OPEN TO INTERNSHIPS · SUMMER/FALL 2026
              </span>
            </div>
          </motion.div>

          {/* Main name */}
          <motion.div variants={itemVariants}>
            <h1
              className="leading-none"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(3rem, 10vw, 7rem)",
                color: "#f0f0f8",
                letterSpacing: "-0.03em",
              }}
            >
              Nouman
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #00f5ff 0%, #3b82f6 50%, #b388ff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  display: "inline-block",
                }}
              >
                Kabir Khan
              </span>
            </h1>
          </motion.div>

          {/* Typing tagline */}
          <motion.div variants={itemVariants} className="flex items-center gap-2">
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
                color: "#7a7a9a",
              }}
            >
              CIS @ GSU ·{" "}
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
                color: "#00f5ff",
                minWidth: "20ch",
                textAlign: "left",
              }}
            >
              {displayed}
              <span className="cursor-blink" style={{ color: "#00f5ff" }}>
                |
              </span>
            </span>
          </motion.div>

          {/* Value prop */}
          <motion.p
            variants={itemVariants}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
              color: "rgba(120,120,160,0.9)",
              maxWidth: "580px",
              lineHeight: 1.7,
              fontWeight: 300,
            }}
          >
            I don&apos;t just analyze data — I translate it into decisions that move organizations
            forward. Building the skill stack to be dangerous.
          </motion.p>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-8 py-2"
          >
            {[
              { value: "3.78", label: "GPA" },
              { value: "3K+", label: "Records Analyzed" },
              { value: "40%", label: "Reporting Time Saved" },
              { value: "85%", label: "Analysis Time Cut" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="stat-number"
                  style={{ fontSize: "1.8rem", lineHeight: 1.1 }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.65rem",
                    color: "#3a3a5c",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginTop: "2px",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 mt-2"
          >
            <a
              href="#projects"
              className="btn-primary px-7 py-3 rounded font-semibold text-sm flex items-center gap-2"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M9 9h6M9 12h6M9 15h4" />
              </svg>
              View Projects
            </a>
            <a
              href="/resume.pdf"
              download
              className="btn-secondary px-7 py-3 rounded font-semibold text-sm flex items-center gap-2"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded font-semibold text-sm flex items-center gap-2 transition-all duration-200"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem",
                background: "transparent",
                border: "1px solid rgba(179,136,255,0.2)",
                color: "#b388ff",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(179,136,255,0.5)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 15px rgba(179,136,255,0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(179,136,255,0.2)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Contact Me
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center gap-2 mt-8"
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.6rem",
                color: "#3a3a5c",
                letterSpacing: "0.2em",
              }}
            >
              SCROLL
            </span>
            <div className="flex flex-col gap-1">
              {[0, 0.15, 0.3].map((delay, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.1, 0.6, 0.1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay }}
                  className="w-px h-4 mx-auto"
                  style={{ background: "rgba(0,245,255,0.4)" }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
