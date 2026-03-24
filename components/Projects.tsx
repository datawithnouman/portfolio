"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    id: "01",
    title: "Vertex A11y",
    badge: "🏆 HackGT 12 Winner",
    badgeColor: "#00f5ff",
    problem: "Millions of websites fail WCAG accessibility standards — costing companies compliance risk and excluding 15% of users.",
    description:
      "Won the Emerging Track at HackGT 12 by building a real-time browser extension that scans web pages for accessibility violations. Analyzed 50+ pages to establish a detection baseline, mapped HTML elements against WCAG 2.1 guidelines, and built an analytics layer to prioritize issues by frequency and business impact.",
    tools: ["React", "Tailwind CSS", "WCAG 2.1", "Data Research", "HTML Analysis"],
    insights: [
      "Identified missing alt text as #1 violation (68% of pages)",
      "Poor contrast ratios affected 52% of tested interfaces",
      "Mapped 200+ unique element-to-guideline violations",
    ],
    impact: "Enabled instant accessibility audits, reducing manual review from hours to seconds for developers.",
    github: "https://github.com/noumankabir",
    demo: "https://devpost.com/noumankabir",
    color: "#00f5ff",
    gradient: "from-cyan-500/10 to-blue-500/5",
  },
  {
    id: "02",
    title: "BillBuddy",
    badge: "AI-Powered",
    badgeColor: "#b388ff",
    problem: "Medical billing errors cost Americans $68 billion/year — most patients have no way to audit complex bills.",
    description:
      "Full-stack AI application that automates medical bill auditing using a hybrid OCR pipeline combining PDF.js and GPT-4o Vision. Cross-references extracted line items against Medicare benchmarks and CPT/ICD-10 databases to flag overcharges, duplicates, and coding errors.",
    tools: ["React.js", "Tailwind CSS", "Supabase", "OpenAI GPT-4o", "PDF.js", "SQL"],
    insights: [
      "Detected overcharges and duplicate billing with high accuracy",
      "Multi-shot prompt engineering constrained LLM to strict JSON",
      "Row-Level Security ensured HIPAA-grade data protection",
    ],
    impact: "Reduced manual bill review time by ~95% — turning a 2-hour audit into a 5-minute process.",
    github: "https://github.com/noumankabir",
    demo: "#",
    color: "#b388ff",
    gradient: "from-purple-500/10 to-pink-500/5",
  },
  {
    id: "03",
    title: "Set-Piece IQ",
    badge: "Sports Analytics",
    badgeColor: "#3b82f6",
    problem: "Soccer coaches spend 3–5 hours manually reviewing set-piece footage with no standardized performance metrics.",
    description:
      "Interactive analytics dashboard processing 12,000+ soccer event records from the StatsBomb API. Modeled Expected Threat (xT) using regression analysis to quantify goal probability by delivery zone. Built dynamic filters for team, player, and game state comparisons.",
    tools: ["Python", "SQL", "Streamlit", "Scikit-learn", "mplsoccer", "StatsBomb API", "Plotly"],
    insights: [
      "xT model quantified goal probability across 40+ delivery zones",
      "Corner kicks from right side showed 23% higher xT than left",
      "Identified top 5 set-piece takers by weighted contribution score",
    ],
    impact: "Cut set-piece analysis time by 85% and improved tactical accuracy of strategies by ~30%.",
    github: "https://github.com/noumankabir",
    demo: "#",
    color: "#3b82f6",
    gradient: "from-blue-500/10 to-cyan-500/5",
  },
  {
    id: "04",
    title: "GSU Sustainability Dashboard",
    badge: "Production · Live",
    badgeColor: "#22c55e",
    problem: "University sustainability teams were tracking waste and energy data manually across 20+ facilities — prone to errors, slow to report.",
    description:
      "End-to-end data analytics pipeline for Georgia State's sustainability operations. Collected and categorized 3,000+ waste audit records using Zabble Zero, built Power BI dashboards for contamination trends, and consolidated energy/water cost data across multiple facilities in Excel.",
    tools: ["Power BI", "Excel", "Zabble Zero", "Data Modeling", "DAX"],
    insights: [
      "Identified top 3 contamination sources across 12 facilities",
      "Diversion rate visualized week-over-week for trend tracking",
      "Energy cost variance flagged anomalies in 4 buildings",
    ],
    impact: "Reduced manual reporting time by 40%, enabling faster operational decisions for facilities leadership.",
    github: "#",
    demo: "#",
    color: "#22c55e",
    gradient: "from-green-500/10 to-emerald-500/5",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="projects" ref={ref} className="py-32 px-6 relative">
      {/* Section glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "200px",
          background: "radial-gradient(ellipse, rgba(59,130,246,0.05) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="section-label">// projects</span>
          <div className="flex items-end justify-between mt-3">
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "2.5rem",
                color: "#f0f0f8",
                lineHeight: 1.2,
              }}
            >
              Things I&apos;ve{" "}
              <span className="gradient-text">actually built.</span>
            </h2>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.7rem",
                color: "#3a3a5c",
                letterSpacing: "0.1em",
              }}
              className="hidden md:block"
            >
              {projects.length} projects
            </span>
          </div>
        </motion.div>

        <div className="flex flex-col gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div
                className="rounded-xl overflow-hidden cursor-pointer"
                style={{
                  background: "rgba(255,255,255,0.015)",
                  border: `1px solid ${expanded === project.id ? project.color + "33" : "rgba(0,245,255,0.06)"}`,
                  transition: "all 0.3s ease",
                  boxShadow:
                    expanded === project.id
                      ? `0 0 30px ${project.color}11, 0 20px 60px rgba(0,0,0,0.3)`
                      : "none",
                }}
                onMouseEnter={(e) => {
                  if (expanded !== project.id) {
                    (e.currentTarget as HTMLElement).style.borderColor = project.color + "22";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.025)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (expanded !== project.id) {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.06)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.015)";
                  }
                }}
                onClick={() => setExpanded(expanded === project.id ? null : project.id)}
              >
                {/* Card header */}
                <div className="p-6 flex items-start justify-between gap-4">
                  <div className="flex items-start gap-5 flex-1 min-w-0">
                    {/* Number */}
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.7rem",
                        color: project.color,
                        opacity: 0.5,
                        flexShrink: 0,
                        marginTop: "4px",
                      }}
                    >
                      {project.id}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3
                          style={{
                            fontFamily: "'Syne', sans-serif",
                            fontWeight: 700,
                            fontSize: "1.25rem",
                            color: "#f0f0f8",
                          }}
                        >
                          {project.title}
                        </h3>
                        <span
                          className="tag-pill"
                          style={{
                            background: project.badgeColor + "15",
                            border: `1px solid ${project.badgeColor}30`,
                            color: project.badgeColor,
                          }}
                        >
                          {project.badge}
                        </span>
                      </div>
                      <p
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.85rem",
                          color: "#7a7a9a",
                          lineHeight: 1.6,
                        }}
                      >
                        {project.problem}
                      </p>
                    </div>
                  </div>

                  {/* Expand button */}
                  <motion.div
                    animate={{ rotate: expanded === project.id ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0 mt-1"
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "4px",
                      background: "rgba(0,245,255,0.05)",
                      border: "1px solid rgba(0,245,255,0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#00f5ff",
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </motion.div>
                </div>

                {/* Tool pills always visible */}
                <div className="px-6 pb-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span key={tool} className="skill-badge">{tool}</span>
                  ))}
                </div>

                {/* Expanded content */}
                <motion.div
                  initial={false}
                  animate={{ height: expanded === project.id ? "auto" : 0, opacity: expanded === project.id ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ overflow: "hidden" }}
                >
                  <div
                    className="px-6 pb-6 border-t flex flex-col gap-6"
                    style={{ borderColor: "rgba(0,245,255,0.06)", paddingTop: "1.5rem" }}
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Description */}
                      <div>
                        <div
                          className="mb-2"
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: "0.65rem",
                            color: project.color,
                            letterSpacing: "0.15em",
                          }}
                        >
                          WHAT I BUILT
                        </div>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#7a7a9a", lineHeight: 1.7 }}>
                          {project.description}
                        </p>
                      </div>

                      {/* Insights + Impact */}
                      <div className="flex flex-col gap-4">
                        <div>
                          <div
                            className="mb-2"
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: "0.65rem",
                              color: project.color,
                              letterSpacing: "0.15em",
                            }}
                          >
                            KEY INSIGHTS
                          </div>
                          <ul className="flex flex-col gap-2">
                            {project.insights.map((insight) => (
                              <li
                                key={insight}
                                className="flex items-start gap-2"
                                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#7a7a9a" }}
                              >
                                <span style={{ color: project.color, flexShrink: 0, marginTop: "4px" }}>›</span>
                                {insight}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div
                          className="p-4 rounded-lg"
                          style={{
                            background: project.color + "08",
                            border: `1px solid ${project.color}15`,
                          }}
                        >
                          <div
                            className="mb-1"
                            style={{
                              fontFamily: "'JetBrains Mono', monospace",
                              fontSize: "0.6rem",
                              color: project.color,
                              letterSpacing: "0.15em",
                            }}
                          >
                            BUSINESS IMPACT
                          </div>
                          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#a0a0c0", lineHeight: 1.6 }}>
                            {project.impact}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 px-4 py-2 rounded text-xs transition-all duration-200"
                        style={{
                          background: "rgba(0,245,255,0.05)",
                          border: "1px solid rgba(0,245,255,0.15)",
                          color: "#00f5ff",
                          fontFamily: "'JetBrains Mono', monospace",
                          letterSpacing: "0.05em",
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        GitHub
                      </a>
                      {project.demo !== "#" && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-2 px-4 py-2 rounded text-xs transition-all duration-200"
                          style={{
                            background: "transparent",
                            border: "1px solid rgba(240,240,248,0.08)",
                            color: "#7a7a9a",
                            fontFamily: "'JetBrains Mono', monospace",
                            letterSpacing: "0.05em",
                          }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
