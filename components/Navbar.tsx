"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div
        className="max-w-6xl mx-auto flex items-center justify-between"
        style={{
          background: scrolled ? "rgba(5,5,8,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(0,245,255,0.06)" : "none",
          transition: "all 0.4s ease",
          borderRadius: scrolled ? "0" : "0",
          padding: scrolled ? "0.75rem 1.5rem" : "0 0",
          margin: scrolled ? "0 -1.5rem" : "0",
          width: scrolled ? "calc(100% + 3rem)" : "100%",
        }}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold"
            style={{
              background: "linear-gradient(135deg, rgba(0,245,255,0.2), rgba(59,130,246,0.2))",
              border: "1px solid rgba(0,245,255,0.3)",
              color: "#00f5ff",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            NK
          </div>
          <span
            className="text-sm font-semibold tracking-wide"
            style={{ fontFamily: "'Syne', sans-serif", color: "rgba(240,240,248,0.7)" }}
          >
            Nouman
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setActive(link.href)}
              className="animated-underline text-sm transition-colors duration-200"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: active === link.href ? "#00f5ff" : "rgba(240,240,248,0.5)",
                letterSpacing: "0.02em",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#00f5ff")}
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color =
                  active === link.href ? "#00f5ff" : "rgba(240,240,248,0.5)")
              }
            >
              {link.label}
            </a>
          ))}
          <a
            href="#seeking"
            className="px-4 py-1.5 rounded text-xs font-semibold transition-all duration-200"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              background: "linear-gradient(135deg, rgba(0,245,255,0.1), rgba(59,130,246,0.1))",
              border: "1px solid rgba(0,245,255,0.25)",
              color: "#00f5ff",
              letterSpacing: "0.05em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "linear-gradient(135deg, rgba(0,245,255,0.2), rgba(59,130,246,0.15))";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 15px rgba(0,245,255,0.15)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "linear-gradient(135deg, rgba(0,245,255,0.1), rgba(59,130,246,0.1))";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            Available 2026
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <motion.span
            animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }}
            className="block w-6 h-0.5 bg-cyan-400"
            style={{ background: "#00f5ff" }}
          />
          <motion.span
            animate={{ opacity: open ? 0 : 1 }}
            className="block w-6 h-0.5"
            style={{ background: "#00f5ff" }}
          />
          <motion.span
            animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }}
            className="block w-6 h-0.5"
            style={{ background: "#00f5ff" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-2 rounded-lg overflow-hidden"
            style={{
              background: "rgba(8,8,15,0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(0,245,255,0.1)",
              maxWidth: "600px",
              margin: "0.5rem auto",
            }}
          >
            <div className="flex flex-col p-4 gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm"
                  style={{
                    color: "rgba(240,240,248,0.6)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
