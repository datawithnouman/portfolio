"use client";

export default function Footer() {
  return (
    <footer
      className="py-10 px-6 border-t"
      style={{ borderColor: "rgba(0,245,255,0.06)" }}
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded flex items-center justify-center text-xs font-bold"
            style={{
              background: "rgba(0,245,255,0.08)",
              border: "1px solid rgba(0,245,255,0.2)",
              color: "#00f5ff",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.65rem",
            }}
          >
            NK
          </div>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.8rem",
              color: "#3a3a5c",
            }}
          >
            Nouman Kabir Khan · Atlanta, GA
          </span>
        </div>

        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.65rem",
            color: "#3a3a5c",
            letterSpacing: "0.1em",
          }}
        >
          Built with Next.js · Tailwind · Framer Motion
        </span>

        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: "#00f5ff",
              boxShadow: "0 0 6px rgba(0,245,255,0.8)",
              animation: "pulse 2s ease-in-out infinite",
            }}
          />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.65rem",
              color: "#00f5ff",
              opacity: 0.6,
              letterSpacing: "0.08em",
            }}
          >
            Open to Internships 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
