import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur border-b-[2px] border-black shadow-[0_2px_0px_#000]" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNav(e, "#hero")}
          className="text-lg font-black tracking-tighter text-black uppercase hover:text-[#f97316] transition-colors"
          style={{ fontFamily: "Impact, sans-serif" }}
        >
          PURVAJA.
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-sm font-black uppercase tracking-widest text-black hover:text-[#f97316] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Status + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 bg-white border-[2px] border-black px-3 py-1 shadow-[3px_3px_0px_#000] text-[10px] font-black uppercase tracking-widest"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Open to work
          </motion.div>
          <a
            href="#contact"
            onClick={(e) => handleNav(e, "#contact")}
            className="bg-[#f97316] text-white text-xs font-black uppercase tracking-widest px-4 py-2 border-[2px] border-black shadow-[3px_3px_0px_#000] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-black transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-black transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-black transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white border-b-[2px] border-black px-6 py-4 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="text-sm font-black uppercase tracking-widest text-black hover:text-[#f97316] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-black mt-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Open to work
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
