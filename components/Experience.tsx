"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Sustainability Analytics Intern",
    org: "Georgia State University",
    period: "Aug 2025 – Present",
    type: "Internship",
    typeColor: "#00f5ff",
    description:
      "Embedded with the campus operations team to build the data infrastructure that drives university-wide sustainability decisions.",
    bullets: [
      "Designed and deployed Power BI dashboards that visualize contamination trends and diversion rates across 12+ facilities — reducing manual reporting cycles by 40%.",
      "Collected, categorized, and analyzed 3,000+ waste audit records using Zabble Zero, generating actionable insights to improve recycling efficiency.",
      "Consolidated multi-source energy, natural gas, and water cost data across facilities in Excel — improving data accuracy and enabling ongoing cost tracking.",
    ],
    skills: ["Power BI", "Excel", "Zabble Zero", "Data Modeling", "Stakeholder Reporting"],
    icon: "📊",
    color: "#00f5ff",
  },
  {
    role: "Team Member",
    org: "Chick-fil-A",
    period: "2023 – Present",
    type: "Part-time",
    typeColor: "#b388ff",
    description:
      "More than customer service — this is where I learned how data-driven operations and process discipline translate to measurable output at scale.",
    bullets: [
      "Operated in one of the highest-volume QSR environments, maintaining top-quartile speed-of-service metrics during peak shifts.",
      "Applied process observation skills to identify inefficiencies in order flow — skills that directly translate to business process analysis.",
      "Balanced 20+ hours/week of work alongside a 3.78 GPA — demonstrating time management and resilience under real constraints.",
    ],
    skills: ["Operations", "Process Improvement", "Team Leadership", "Quality Control"],
    icon: "⚙️",
    color: "#b388ff",
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="py-32 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="section-label">// experience</span>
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
            Where I&apos;ve put in
            <br />
            <span className="gradient-text">the actual work.</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-0 top-0 bottom-0 w-px hidden md:block"
            style={{
              background: "linear-gradient(180deg, #00f5ff, rgba(0,245,255,0.1) 80%, transparent)",
              marginLeft: "1.25rem",
            }}
          />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="md:pl-14 relative"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-0 hidden md:block"
                  style={{ top: "1.25rem", marginLeft: "0.65rem" }}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      background: exp.color,
                      boxShadow: `0 0 10px ${exp.color}60`,
                    }}
                  />
                </div>

                <div
                  className="glass-card rounded-xl p-6"
                  style={{ borderColor: `${exp.color}15` }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{
                          background: `${exp.color}10`,
                          border: `1px solid ${exp.color}20`,
                        }}
                      >
                        {exp.icon}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-0.5">
                          <h3
                            style={{
                              fontFamily: "'Syne', sans-serif",
                              fontWeight: 700,
                              fontSize: "1.1rem",
                              color: "#f0f0f8",
                            }}
                          >
                            {exp.role}
                          </h3>
                          <span
                            className="tag-pill"
                            style={{
                              background: `${exp.typeColor}10`,
                              border: `1px solid ${exp.typeColor}25`,
                              color: exp.typeColor,
                            }}
                          >
                            {exp.type}
                          </span>
                        </div>
                        <div
                          style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: "0.85rem",
                            color: "#7a7a9a",
                          }}
                        >
                          {exp.org}
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.7rem",
                        color: "#3a3a5c",
                        letterSpacing: "0.05em",
                        flexShrink: 0,
                        marginTop: "4px",
                      }}
                    >
                      {exp.period}
                    </div>
                  </div>

                  <p
                    className="mb-4"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.85rem",
                      color: "#7a7a9a",
                      lineHeight: 1.7,
                      fontStyle: "italic",
                    }}
                  >
                    {exp.description}
                  </p>

                  <ul className="flex flex-col gap-3 mb-5">
                    {exp.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-3"
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.85rem",
                          color: "#8a8ab0",
                          lineHeight: 1.7,
                        }}
                      >
                        <span style={{ color: exp.color, flexShrink: 0, marginTop: "6px", fontSize: "8px" }}>◆</span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="tag-pill"
                        style={{
                          background: `${exp.color}08`,
                          border: `1px solid ${exp.color}15`,
                          color: exp.color,
                          opacity: 0.8,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 p-6 rounded-xl flex flex-wrap gap-6 items-center"
          style={{
            background: "rgba(0,245,255,0.03)",
            border: "1px solid rgba(0,245,255,0.08)",
          }}
        >
          <div className="text-3xl">🎓</div>
          <div className="flex-1">
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                color: "#f0f0f8",
                marginBottom: "4px",
              }}
            >
              Georgia State University — BBA, Computer Information Systems
            </div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#7a7a9a" }}>
              Graduating December 2027 · GPA: 3.78 · President&apos;s List (Spring 2025)
            </div>
            <div
              className="mt-2 flex flex-wrap gap-2"
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#00f5ff", opacity: 0.6 }}
            >
              {["Data Mining & Predictive Analysis", "SQL for Business Intelligence", "Data Visualization", "AI in Business"].map((c) => (
                <span key={c} className="skill-badge">{c}</span>
              ))}
            </div>
          </div>
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "2rem",
              background: "linear-gradient(135deg, #00f5ff, #3b82f6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            3.78
          </div>
        </motion.div>
      </div>
    </section>
  );
}
