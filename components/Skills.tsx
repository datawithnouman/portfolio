"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    label: "Data & Analytics",
    icon: "📊",
    color: "#00f5ff",
    skills: [
      { name: "Excel / Power Query", level: 90 },
      { name: "SQL", level: 82 },
      { name: "Python / Pandas", level: 75 },
      { name: "R", level: 60 },
    ],
  },
  {
    label: "Visualization",
    icon: "📈",
    color: "#3b82f6",
    skills: [
      { name: "Power BI / DAX", level: 88 },
      { name: "Tableau", level: 72 },
      { name: "Plotly / Matplotlib", level: 78 },
      { name: "Streamlit", level: 70 },
    ],
  },
  {
    label: "Machine Learning",
    icon: "🤖",
    color: "#b388ff",
    skills: [
      { name: "Scikit-learn", level: 70 },
      { name: "Regression Analysis", level: 80 },
      { name: "NLP Basics", level: 60 },
      { name: "Predictive Analytics", level: 72 },
    ],
  },
  {
    label: "Business & Tools",
    icon: "⚡",
    color: "#22c55e",
    skills: [
      { name: "Process Analysis", level: 85 },
      { name: "A/B Testing", level: 68 },
      { name: "Git / VS Code", level: 80 },
      { name: "OpenAI API", level: 72 },
    ],
  },
];

const techBadges = [
  "Python", "SQL", "R", "Excel", "Power BI", "Tableau",
  "Scikit-learn", "Pandas", "NumPy", "Plotly", "Matplotlib",
  "Streamlit", "React.js", "Tailwind CSS", "Supabase",
  "OpenAI API", "Git", "VS Code", "Zabble Zero", "StatsBomb API",
  "DAX", "Power Query", "mplsoccer", "PDF.js",
];

function SkillBar({ name, level, color, inView }: { name: string; level: number; color: string; inView: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.82rem", color: "#8a8ab0" }}>
          {name}
        </span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: color, opacity: 0.7 }}>
          {level}%
        </span>
      </div>
      <div
        className="h-1 rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.05)" }}
      >
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
          style={{
            background: `linear-gradient(90deg, ${color}cc, ${color})`,
            boxShadow: `0 0 8px ${color}40`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="py-32 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="section-label">// skills</span>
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
            The stack I use to
            <br />
            <span className="gradient-text">get things done.</span>
          </h2>
        </motion.div>

        {/* Skill bars grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xl">{cat.icon}</span>
                <span
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    color: cat.color,
                  }}
                >
                  {cat.label}
                </span>
              </div>
              <div className="flex flex-col gap-4">
                {cat.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={cat.color}
                    inView={inView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* All tech badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <div
            className="mb-4"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.65rem",
              color: "#3a3a5c",
              letterSpacing: "0.15em",
            }}
          >
            FULL TECH INVENTORY
          </div>
          <div className="flex flex-wrap gap-2">
            {techBadges.map((badge, i) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: i * 0.02 + 0.5 }}
                className="skill-badge"
              >
                {badge}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
