export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white/40 text-sm font-black uppercase tracking-widest">
          © {new Date().getFullYear()} Purvaja Narayana. All rights reserved.
        </p>
        <nav className="flex gap-6">
          {["#about", "#tech-stack", "#experience", "#projects", "#contact"].map((href) => (
            <a
              key={href}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-white/40 text-xs font-black uppercase tracking-widest hover:text-[#ffff00] transition-colors"
            >
              {href.replace("#", "").replace("-", " ")}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
