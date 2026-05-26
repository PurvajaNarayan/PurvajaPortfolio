import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub, FiArrowUpRight } from "react-icons/fi";
import { SiReact, SiNextdotjs, SiPython, SiFastapi, SiPostgresql, SiLangchain, SiPytorch } from "react-icons/si";
import { FaRobot, FaAws } from "react-icons/fa";

const techIconMap = {
  React: { icon: <SiReact />, color: "#61DAFB" },
  "Next.js": { icon: <SiNextdotjs />, color: "#000000" },
  Python: { icon: <SiPython />, color: "#3776AB" },
  FastAPI: { icon: <SiFastapi />, color: "#009688" },
  PostgreSQL: { icon: <SiPostgresql />, color: "#4169E1" },
  LangChain: { icon: <SiLangchain />, color: "#00A67E" },
  PyTorch: { icon: <SiPytorch />, color: "#EE4C2C" },
  AWS: { icon: <FaAws />, color: "#FF9900" },
  LLM: { icon: <FaRobot />, color: "#7B2FBE" },
};

const projects = [
  {
    title: "RAG Search Engine",
    subtitle: "AI-Powered Document Search",
    description: "An intelligent document retrieval system using Retrieval-Augmented Generation for semantic search over large knowledge bases.",
    impact: "Reduced search time by 60% with semantic vector search over 50K+ documents.",
    tech: ["Python", "LangChain", "FastAPI", "PostgreSQL"],
    github: "https://github.com/PurvajaNarayan",
    live: "#",
    accent: "#f97316",
  },
  {
    title: "AI Chat Assistant",
    subtitle: "LLM-Powered Support Bot",
    description: "A context-aware conversational AI assistant built with fine-tuned LLMs, deployed as a full-stack web application.",
    impact: "Handles 1000+ queries/day with 90%+ user satisfaction across diverse topics.",
    tech: ["React", "Python", "LLM", "FastAPI"],
    github: "https://github.com/PurvajaNarayan",
    live: "#",
    accent: "#0ea5e9",
  },
  {
    title: "ML Pipeline",
    subtitle: "End-to-End ML Orchestration",
    description: "Automated MLOps pipeline for training, evaluating, and deploying NLP classification models with CI/CD integration.",
    impact: "Achieved 92% accuracy on multi-class text classification with automated retraining.",
    tech: ["Python", "PyTorch", "AWS"],
    github: "https://github.com/PurvajaNarayan",
    live: "#",
    accent: "#7B2FBE",
  },
  {
    title: "Portfolio Site",
    subtitle: "This Website",
    description: "This very portfolio — a neo-brutalist React application with Framer Motion animations, Tailwind CSS, and a crossword tech stack section.",
    impact: "Built to showcase AI/ML projects with interactive animations and modern design.",
    tech: ["React", "Next.js"],
    github: "https://github.com/PurvajaNarayan",
    live: "#",
    accent: "#22c55e",
  },
];

const accentColors = ["#f97316", "#0ea5e9", "#7B2FBE"];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="w-full bg-[#edf2ff] py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-start justify-between mb-16 gap-8 border-b-[3px] border-black pb-12"
        >
          <div>
            <div className="inline-flex items-center gap-3 bg-white border-[2.5px] border-black px-4 py-1 shadow-[4px_4px_0px_#000] mb-4">
              <span className="w-2 h-2 bg-[#f97316] animate-pulse" />
              <p className="text-black text-[11px] font-black tracking-[0.4em] uppercase">SELECTED_WORKS / 2024</p>
            </div>
            <h2
              className="font-black uppercase leading-[0.85] tracking-tighter text-black"
              style={{ fontFamily: "Impact, sans-serif", fontSize: "clamp(3rem, 9vw, 5.5rem)" }}
            >
              SELECTED<br /><span className="text-[#f97316]">PROJECTS</span>
            </h2>
          </div>
          <p className="max-w-xs text-black font-black text-xs uppercase border-l-4 border-black pl-4 leading-relaxed mt-4">
            {projects.length} projects built at the intersection of AI, ML, and full-stack engineering.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {projects.map((project, i) => {
            const isSelected = selected === i;
            const accent = accentColors[i % accentColors.length];

            return (
              <motion.div
                key={i}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, layout: { duration: 0.4, type: "spring" } }}
                className={`${isSelected ? "col-span-full" : ""}`}
              >
                <div
                  className="border-[3px] border-black bg-white shadow-[6px_6px_0px_#000] hover:shadow-[2px_2px_0px_#000] hover:translate-x-[4px] hover:translate-y-[4px] transition-all cursor-pointer overflow-hidden"
                  onClick={() => setSelected(isSelected ? null : i)}
                >
                  {/* Window header */}
                  <div className="flex items-center justify-between px-4 py-2 border-b-[2px] border-black" style={{ backgroundColor: accent }}>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-white/30 border border-black" />
                      <div className="w-3 h-3 rounded-full bg-white/30 border border-black" />
                      <div className="w-3 h-3 rounded-full bg-white/30 border border-black" />
                    </div>
                    <span className="text-[9px] font-black text-white uppercase tracking-widest">{project.subtitle}</span>
                    <FiArrowUpRight className="text-white w-4 h-4" />
                  </div>

                  <div className="p-5 md:p-6">
                    <h3
                      className="text-2xl md:text-3xl font-black uppercase tracking-tighter leading-none mb-3 text-black"
                      style={{ fontFamily: "Impact, sans-serif" }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-black/70 text-sm font-medium leading-relaxed mb-4">{project.description}</p>

                    {/* Tech icons */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => {
                        const item = techIconMap[t];
                        return item ? (
                          <div key={t} className="flex items-center gap-1 text-xs font-black border-[2px] border-black px-2 py-1 bg-white">
                            <span style={{ color: item.color }}>{item.icon}</span>
                            <span className="text-[9px] uppercase tracking-wider">{t}</span>
                          </div>
                        ) : (
                          <span key={t} className="text-[9px] font-black border-[2px] border-black px-2 py-1 uppercase tracking-wider">{t}</span>
                        );
                      })}
                    </div>

                    {/* Expanded */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="bg-[#ffff00] border-[2px] border-black p-4 mb-4 shadow-[4px_4px_0px_#000]">
                            <p className="text-[10px] font-black uppercase tracking-widest text-black/60 mb-1">IMPACT</p>
                            <p className="text-sm font-black text-black">{project.impact}</p>
                          </div>
                          <div className="flex gap-3">
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-2 bg-black text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 border-[2px] border-black shadow-[3px_3px_0px_rgba(0,0,0,0.3)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
                            >
                              <FiExternalLink className="w-3 h-3" />
                              LAUNCH
                            </a>
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-2 bg-white text-black text-[10px] font-black uppercase tracking-widest px-4 py-2 border-[2px] border-black shadow-[3px_3px_0px_#000] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
                            >
                              <FiGithub className="w-3 h-3" />
                              SOURCE
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
