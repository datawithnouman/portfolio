"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Construct mailto link
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.location.href = `mailto:mkabirkhan1@student.gsu.edu?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const contacts = [
    {
      label: "Email",
      value: "mkabirkhan1@student.gsu.edu",
      href: "mailto:mkabirkhan1@student.gsu.edu",
      color: "#00f5ff",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/noumankabirkhan",
      href: "https://linkedin.com/in/noumankabirkhan",
      color: "#3b82f6",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      label: "Devpost",
      value: "devpost.com/noumankabir",
      href: "https://devpost.com/noumankabir",
      color: "#b388ff",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.002 1.61L0 12.004 6.002 22.39h11.996L24 12.004 17.998 1.61H6.002zm1.593 4.084h4.947c3.482 0 6.293 2.811 6.293 6.31 0 3.5-2.811 6.311-6.293 6.311H7.595V5.694zm2.517 2.357v7.908h2.43c2.1 0 3.776-1.67 3.776-3.954s-1.676-3.954-3.776-3.954h-2.43z" />
        </svg>
      ),
    },
    {
      label: "Phone",
      value: "(404) 940-9582",
      href: "tel:4049409582",
      color: "#22c55e",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.77 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.68 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.64a16 16 0 0 0 5.45 5.45l1.01-1.01a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z" />
        </svg>
      ),
    },
  ];

  const inputStyle = {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(0,245,255,0.08)",
    borderRadius: "8px",
    color: "#f0f0f8",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.9rem",
    padding: "0.75rem 1rem",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  return (
    <section id="contact" ref={ref} className="py-32 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="section-label">// contact</span>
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
            Let&apos;s build something
            <br />
            <span className="gradient-text">worth talking about.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left: Contact links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6"
          >
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.95rem",
                color: "#7a7a9a",
                lineHeight: 1.8,
                fontWeight: 300,
              }}
            >
              Whether you&apos;re a recruiter, a founder, or someone who wants to nerd out about
              data — my inbox is open. I respond within 24 hours.
            </p>

            <div className="flex flex-col gap-3">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(0,245,255,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = c.color + "30";
                    (e.currentTarget as HTMLElement).style.background = c.color + "06";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.06)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)";
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-200"
                    style={{
                      background: c.color + "10",
                      border: `1px solid ${c.color}20`,
                      color: c.color,
                    }}
                  >
                    {c.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.6rem",
                        color: c.color,
                        letterSpacing: "0.12em",
                        marginBottom: "2px",
                        opacity: 0.8,
                      }}
                    >
                      {c.label.toUpperCase()}
                    </div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#a0a0c0" }}>
                      {c.value}
                    </div>
                  </div>
                  <svg
                    className="ml-auto transition-transform duration-200 group-hover:translate-x-1"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={c.color}
                    strokeWidth="2"
                    style={{ opacity: 0.4 }}
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  className="block mb-1.5"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.65rem",
                    color: "#3a3a5c",
                    letterSpacing: "0.15em",
                  }}
                >
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Smith"
                  style={inputStyle}
                  onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(0,245,255,0.25)")}
                  onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(0,245,255,0.08)")}
                />
              </div>
              <div>
                <label
                  className="block mb-1.5"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.65rem",
                    color: "#3a3a5c",
                    letterSpacing: "0.15em",
                  }}
                >
                  YOUR EMAIL
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  style={inputStyle}
                  onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(0,245,255,0.25)")}
                  onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(0,245,255,0.08)")}
                />
              </div>
              <div>
                <label
                  className="block mb-1.5"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.65rem",
                    color: "#3a3a5c",
                    letterSpacing: "0.15em",
                  }}
                >
                  MESSAGE
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role or opportunity..."
                  style={{ ...inputStyle, resize: "none" }}
                  onFocus={(e) => ((e.target as HTMLTextAreaElement).style.borderColor = "rgba(0,245,255,0.25)")}
                  onBlur={(e) => ((e.target as HTMLTextAreaElement).style.borderColor = "rgba(0,245,255,0.08)")}
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-lg font-bold text-sm transition-all duration-200"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  background: sent
                    ? "linear-gradient(135deg, #22c55e, #16a34a)"
                    : "linear-gradient(135deg, rgba(0,245,255,0.15), rgba(59,130,246,0.1))",
                  border: sent ? "1px solid #22c55e40" : "1px solid rgba(0,245,255,0.25)",
                  color: sent ? "#fff" : "#00f5ff",
                  letterSpacing: "0.05em",
                }}
                onMouseEnter={(e) => {
                  if (!sent) {
                    (e.currentTarget as HTMLElement).style.background =
                      "linear-gradient(135deg, rgba(0,245,255,0.25), rgba(59,130,246,0.2))";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(0,245,255,0.15)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!sent) {
                    (e.currentTarget as HTMLElement).style.background =
                      "linear-gradient(135deg, rgba(0,245,255,0.15), rgba(59,130,246,0.1))";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }
                }}
              >
                {sent ? "✓ Message Ready — Opening Mail Client" : "Send Message →"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
