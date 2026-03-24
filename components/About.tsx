"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-32 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Story */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="section-label">// about me</span>
              <h2
                className="mt-3"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "2.5rem",
                  color: "#f0f0f8",
                  lineHeight: 1.2,
                }}
              >
                Building from
                <br />
                <span className="gradient-text">the ground up.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.95rem",
                  color: "#7a7a9a",
                  lineHeight: 1.8,
                  fontWeight: 300,
                }}
              >
                I&apos;m an international student from Atlanta — no shortcuts, no safety net,
                just relentless work. Balancing a part-time job, a 3.78 GPA, and building
                real analytics skills while everyone else is still figuring out Excel.
              </p>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.95rem",
                  color: "#7a7a9a",
                  lineHeight: 1.8,
                  fontWeight: 300,
                }}
              >
                My focus: turning messy datasets into stories that executives can act on.
                Power BI dashboards that cut reporting time in half. Python models that
                replace three days of manual analysis. Tools that make organizations smarter.
              </p>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.95rem",
                  color: "#7a7a9a",
                  lineHeight: 1.8,
                  fontWeight: 300,
                }}
              >
                I&apos;m early in my career — and that&apos;s exactly why you should pay attention.
                The ceiling is very high.
              </p>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 mt-2">
              {[
                {
                  label: "LinkedIn",
                  href: "https://linkedin.com/in/noumankabirkhan",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                },
                {
                  label: "Devpost",
                  href: "https://devpost.com/noumankabir",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.002 1.61L0 12.004 6.002 22.39h11.996L24 12.004 17.998 1.61H6.002zm1.593 4.084h4.947c3.482 0 6.293 2.811 6.293 6.31 0 3.5-2.811 6.311-6.293 6.311H7.595V5.694zm2.517 2.357v7.908h2.43c2.1 0 3.776-1.67 3.776-3.954s-1.676-3.954-3.776-3.954h-2.43z" />
                    </svg>
                  ),
                },
                {
                  label: "Email",
                  href: "mailto:mkabirkhan1@student.gsu.edu",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded text-xs transition-all duration-200"
                  style={{
                    background: "rgba(0,245,255,0.04)",
                    border: "1px solid rgba(0,245,255,0.1)",
                    color: "#7a7a9a",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.25)";
                    (e.currentTarget as HTMLElement).style.color = "#00f5ff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.1)";
                    (e.currentTarget as HTMLElement).style.color = "#7a7a9a";
                  }}
                >
                  {link.icon}
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Info cards */}
          <div className="flex flex-col gap-4">
            {[
              {
                icon: "🎓",
                title: "Georgia State University",
                sub: "BBA · Computer Information Systems · Dec 2027",
                detail: "GPA: 3.78 · President's List Spring 2025",
                color: "#00f5ff",
              },
              {
                icon: "📍",
                title: "Atlanta, Georgia",
                sub: "F1 Visa · Authorized to Work on OPT/CPT",
                detail: "Available for in-person & remote roles",
                color: "#3b82f6",
              },
              {
                icon: "🎯",
                title: "Career Focus",
                sub: "Data Analytics · Business Intelligence · Product Analysis",
                detail: "Open to Cybersecurity & AI roles long-term",
                color: "#b388ff",
              },
              {
                icon: "⚡",
                title: "What Drives Me",
                sub: "Turning ambition into output, every single day",
                detail: "Hackathon winner · Campus data analyst · Always building",
                color: "#00f5ff",
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card p-5 rounded-lg flex items-start gap-4"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                  style={{
                    background: `rgba(${card.color === "#00f5ff" ? "0,245,255" : card.color === "#3b82f6" ? "59,130,246" : "179,136,255"},0.08)`,
                    border: `1px solid rgba(${card.color === "#00f5ff" ? "0,245,255" : card.color === "#3b82f6" ? "59,130,246" : "179,136,255"},0.15)`,
                  }}
                >
                  {card.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      color: "#f0f0f8",
                      marginBottom: "2px",
                    }}
                  >
                    {card.title}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.8rem",
                      color: "#7a7a9a",
                      marginBottom: "2px",
                    }}
                  >
                    {card.sub}
                  </div>
                  <div
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.65rem",
                      color: card.color,
                      opacity: 0.7,
                    }}
                  >
                    {card.detail}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
