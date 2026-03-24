"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Seeking() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="seeking" ref={ref} className="py-24 px-6 relative">
      {/* Strong glow behind this section */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,245,255,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl p-10 md:p-14 overflow-hidden"
          style={{
            background: "rgba(8,8,15,0.8)",
            border: "1px solid rgba(0,245,255,0.2)",
            boxShadow: "0 0 60px rgba(0,245,255,0.06), inset 0 1px 0 rgba(0,245,255,0.08)",
          }}
        >
          {/* Corner accents */}
          <div
            className="absolute top-0 left-0 w-16 h-16 pointer-events-none"
            style={{
              borderTop: "1px solid #00f5ff",
              borderLeft: "1px solid #00f5ff",
              borderTopLeftRadius: "16px",
              opacity: 0.4,
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-16 h-16 pointer-events-none"
            style={{
              borderBottom: "1px solid #00f5ff",
              borderRight: "1px solid #00f5ff",
              borderBottomRightRadius: "16px",
              opacity: 0.4,
            }}
          />

          {/* Animated dots top right */}
          <div className="absolute top-6 right-6 flex gap-2">
            {[0, 0.3, 0.6].map((delay, i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 2, repeat: Infinity, delay }}
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#00f5ff" }}
              />
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-10 items-start">
            {/* Left content */}
            <div className="flex-1">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
                style={{
                  background: "rgba(0,245,255,0.08)",
                  border: "1px solid rgba(0,245,255,0.2)",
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
                    fontSize: "0.65rem",
                    color: "#00f5ff",
                    letterSpacing: "0.15em",
                  }}
                >
                  ACTIVELY SEEKING OPPORTUNITIES
                </span>
              </div>

              <h2
                className="mb-4"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                  color: "#f0f0f8",
                  lineHeight: 1.2,
                }}
              >
                Available for
                <br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #00f5ff 0%, #3b82f6 60%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Summer & Fall 2026
                </span>
              </h2>

              <p
                className="mb-6"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "1rem",
                  color: "#7a7a9a",
                  lineHeight: 1.7,
                  maxWidth: "480px",
                  fontWeight: 300,
                }}
              >
                I&apos;m a fast learner, a high-output worker, and I bring both technical skills
                and business thinking to the table. If you&apos;re looking for someone who will
                actually move the needle — let&apos;s talk.
              </p>

              {/* Role types */}
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  { label: "Data Analytics", color: "#00f5ff" },
                  { label: "Business Intelligence", color: "#3b82f6" },
                  { label: "Business Analysis", color: "#b388ff" },
                  { label: "Product Analysis", color: "#22c55e" },
                  { label: "Data Engineering", color: "#f59e0b" },
                ].map((role) => (
                  <span
                    key={role.label}
                    className="px-4 py-2 rounded-lg text-sm font-medium"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      background: `${role.color}10`,
                      border: `1px solid ${role.color}25`,
                      color: role.color,
                    }}
                  >
                    {role.label}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-lg font-semibold text-sm transition-all duration-200"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  background: "linear-gradient(135deg, #00f5ff, #3b82f6)",
                  color: "#05050a",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(0,245,255,0.3)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Get In Touch
              </a>
            </div>

            {/* Right: Quick facts */}
            <div className="flex flex-col gap-4 md:w-64">
              {[
                { label: "Authorization", value: "CPT / OPT Eligible", icon: "🌐" },
                { label: "Location", value: "Atlanta, GA · Remote OK", icon: "📍" },
                { label: "Availability", value: "Summer 2026 · Fall 2026", icon: "📅" },
                { label: "Response Time", value: "Under 24 hours", icon: "⚡" },
                { label: "Visa Status", value: "F-1 Student Visa", icon: "🎓" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-3 rounded-lg"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(0,245,255,0.06)",
                  }}
                >
                  <span className="text-lg">{item.icon}</span>
                  <div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.6rem",
                        color: "#3a3a5c",
                        letterSpacing: "0.1em",
                        marginBottom: "1px",
                      }}
                    >
                      {item.label.toUpperCase()}
                    </div>
                    <div
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.8rem",
                        color: "#a0a0c0",
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
