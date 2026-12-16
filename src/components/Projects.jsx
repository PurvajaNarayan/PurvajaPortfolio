import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const projects = [
  {
    title: "FlowMind",
    description: "Multi-agent flowchart QA reaching 98.7% accuracy with 90% fewer LLM calls.",
    link: "https://github.com/PurvajaNarayan/FlowMind",
  },
  {
    title: "Safe Navigator",
    description: "ML-powered safe-route navigation and RAG chatbot for Boston, used by 1,000 people.",
    link: "https://github.com/himabindu-peramala/Boston-pulse",
  },
  {
    title: "FinanceAdvisor",
    description: "Real-time financial advisor LLM with QLoRA fine-tuning and streaming market news.",
    link: "https://github.com/PurvajaNarayan/FinanceAdvisor",
  },
  {
    title: "Rotto Job Search Agent",
    description: "Plain-English recruiter search turning briefs into validated SQL filters with Claude.",
    link: "https://github.com/PurvajaNarayan/rotto-jobsearch-agent",
  },
  {
    title: "Smart Wheelchair",
    description: "Voice- and app-controlled wheelchair with obstacle detection and vitals monitoring.",
    link: "https://github.com/PurvajaNarayan/SmartWheelchair",
  },
  {
    title: "Resume Parsing & Matching API",
    description: "Spring Boot microservices scoring resumes against job descriptions with gap analysis.",
    link: null,
  },
  {
    title: "DRL Agents",
    description: "Deep RL trading agents (Rainbow DQN, PPO) for partially observable markets.",
    link: "https://drive.google.com/file/d/1s8wMCkwbVNsAsLy2Rfd7ttHbpjCLqZoG/view?usp=sharing",
  },
  {
    title: "Pose Estimation on Jetson Orin",
    description: "Published C++ edge pose estimation on Jetson Orin reaching 85% OKS.",
    link: "https://drive.google.com/file/d/17woUL2PBAKu_w2PJqTB5N9dI_k0t7F-7/view?usp=sharing",
  },
];

const accentColors = ["#f97316", "#0ea5e9", "#7B2FBE", "#22c55e"];

const isGithub = (url) => url?.includes("github.com");

// Group projects into slides of 2 (stacked one below the other)
const slides = [];
for (let i = 0; i < projects.length; i += 2) slides.push(projects.slice(i, i + 2));

export default function Projects() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [viewportH, setViewportH] = useState(800);
  const [step, setStep] = useState(0);
  const lastH = useRef(0);
  const shiftMV = useMotionValue(0);
  const strideMV = useMotionValue(0);
  const count = slides.length;
  const HOLD = 0.4; // share of each step where the card just rests before sliding
  const stepsTotal = count - 1 + HOLD;
  const stepPx = viewportH * 0.75; // scroll distance per card on phones

  // Measure card spacing + total slide distance
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (track && track.children.length > 1) {
        shiftMV.set(Math.max(0, track.scrollWidth - window.innerWidth));
        strideMV.set(track.children[1].offsetLeft - track.children[0].offsetLeft);
      }
      // Ignore small height changes (mobile browser toolbars showing/hiding)
      const h = window.innerHeight;
      if (Math.abs(h - lastH.current) > 150) {
        lastH.current = h;
        setViewportH(h);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [shiftMV, strideMV]);

  const { scrollYProgress: progress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Where are we? card index i, and t = how far the slide to the next card has gone (eased)
  const locate = (p) => {
    const n = count - 1;
    const g = Math.min(Math.max(p, 0), 1) * stepsTotal;
    const i = Math.min(Math.floor(g), n);
    let t = 0;
    if (i < n) {
      const raw = Math.min(Math.max((g - i - HOLD) / (1 - HOLD), 0), 1);
      t = raw * raw * (3 - 2 * raw);
    }
    return { i, t };
  };

  const x = useTransform([progress, shiftMV, strideMV], ([p, sh, stride]) => {
    const { i, t } = locate(p);
    const a = Math.min(i * stride, sh);
    const b = Math.min((i + 1) * stride, sh);
    return -(a + (b - a) * t);
  });

  useMotionValueEvent(progress, "change", (p) => {
    const { i, t } = locate(p);
    setStep(Math.min(count - 1, i + (t >= 0.5 ? 1 : 0)));
  });

  return (
    <section id="projects" className="relative w-full bg-[#edf2ff]">
      {/* Mobile — pinned horizontal slider */}
      <div ref={sectionRef} className="md:hidden relative" style={{ height: viewportH + stepsTotal * stepPx }}>
      <div className="sticky top-0 h-svh overflow-hidden flex flex-col pt-20 pb-5">
        {/* Header */}
        <div className="max-w-7xl w-full mx-auto px-6 mb-4 md:mb-5 shrink-0">
          <div className="flex flex-row items-end justify-between gap-4 border-b-[3px] border-black pb-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-3 bg-white border-[2.5px] border-black px-4 py-1 shadow-[4px_4px_0px_#000]">
                <span className="w-2 h-2 bg-[#f97316] animate-pulse" />
                <p className="text-black text-[11px] font-black tracking-[0.4em] uppercase">SELECTED_WORKS / All time</p>
              </div>
              <h2
                className="font-black uppercase leading-[0.85] tracking-tighter text-black"
                style={{ fontFamily: "Impact, sans-serif", fontSize: "clamp(2rem, 6vw, 3.75rem)" }}
              >
                SELECTED <span className="text-[#f97316]">PROJECTS</span>
              </h2>
            </div>
            <p className="hidden sm:block text-black/60 text-[10px] font-black uppercase tracking-[0.3em] pb-1">
              Scroll down
            </p>
          </div>
        </div>

        {/* Horizontal track — slides as the page scrolls */}
        <div className="relative flex-1 min-h-0">
          <motion.div
            ref={trackRef}
            style={{
              x,
              touchAction: "pan-y",
              willChange: "transform",
              paddingLeft: "max(1.5rem, calc((100vw - 80rem) / 2 + 1.5rem))",
              paddingRight: "1.5rem",
            }}
            className="flex gap-8 h-full w-max items-stretch pb-2"
          >
            {slides.map((slide, si) => (
              <div
                key={si}
                className="w-[calc(100vw-3rem)] shrink-0 h-full flex flex-col gap-4 md:gap-5 pr-2 pb-2"
              >
                {slide.map((project, pi) => {
                  const idx = si * 2 + pi;
                  const accent = accentColors[idx % accentColors.length];
                  return (
                    <div
                      key={project.title}
                      className="flex-1 min-h-0 flex flex-col border-[3px] border-black bg-white shadow-[5px_5px_0px_#000] overflow-hidden"
                    >
                      <div
                        className="flex items-center justify-between px-3 py-1.5 border-b-[2px] border-black shrink-0"
                        style={{ backgroundColor: accent }}
                      >
                        <div className="flex gap-1">
                          <div className="w-2.5 h-2.5 rounded-full bg-white/30 border border-black" />
                          <div className="w-2.5 h-2.5 rounded-full bg-white/30 border border-black" />
                          <div className="w-2.5 h-2.5 rounded-full bg-white/30 border border-black" />
                        </div>
                        <span className="text-[9px] font-black text-white uppercase tracking-widest">0{idx + 1}</span>
                      </div>

                      <div className="p-4 md:p-5 flex flex-col flex-1 min-h-0 gap-2">
                        <h3 className="text-base md:text-lg font-black tracking-wide leading-snug text-black">
                          {project.title}
                        </h3>
                        <p className="text-black/70 text-xs md:text-sm font-medium leading-snug flex-1">
                          {project.description}
                        </p>

                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-auto inline-flex items-center gap-1.5 self-start bg-black text-white text-[10px] font-black uppercase tracking-widest px-3 py-2 border-[2px] border-black shadow-[2px_2px_0px_rgba(0,0,0,0.25)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                          >
                            {isGithub(project.link) ? (
                              <FiGithub className="w-3 h-3" />
                            ) : (
                              <FiExternalLink className="w-3 h-3" />
                            )}
                            {isGithub(project.link) ? "GitHub" : "View"}
                          </a>
                        ) : (
                          <span className="mt-auto text-[10px] font-black uppercase tracking-widest text-black/40">
                            Link coming soon
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Step counter + scroll cue */}
        <div className="relative z-10 flex items-center justify-center gap-3 shrink-0 pt-2 text-[10px] font-black uppercase tracking-[0.3em] text-black/60">
          <span>{step + 1} / {count}</span>
          <span aria-hidden className="animate-bounce">↓</span>
        </div>

        {/* Vertical step dots (right edge) */}
        <div className="absolute right-1 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
          {Array.from({ length: count }).map((_, k) => (
            <span
              key={k}
              className={`w-2 rounded-full border-[1.5px] border-black transition-all duration-300 ${k === step ? "h-6 bg-[#f97316]" : "h-2 bg-white"}`}
            />
          ))}
        </div>
      </div>
      </div>

      {/* Laptop / desktop — original 4x2 grid */}
      <div className="hidden md:flex w-full min-h-screen py-12 overflow-hidden flex-col justify-center">
        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-start justify-between gap-4 border-b-[3px] border-black pb-6"
          >
            <div>
              <div className="inline-flex items-center gap-3 bg-white border-[2.5px] border-black px-4 py-1 shadow-[4px_4px_0px_#000] mb-3">
                <span className="w-2 h-2 bg-[#f97316] animate-pulse" />
                <p className="text-black text-[11px] font-black tracking-[0.4em] uppercase">SELECTED_WORKS / All time</p>
              </div>
              <h2
                className="font-black uppercase leading-[0.85] tracking-tighter text-black"
                style={{ fontFamily: "Impact, sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
              >
                SELECTED <span className="text-[#f97316]">PROJECTS</span>
              </h2>
            </div>
            <p className="max-w-xs text-black font-black text-xs uppercase border-l-4 border-black pl-4 leading-relaxed md:mt-2">
              {projects.length} projects built at the intersection of AI, ML, and full-stack engineering.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 auto-rows-fr">
            {projects.map((project, i) => {
              const accent = accentColors[i % accentColors.length];
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="h-full"
                >
                  <div className="h-full flex flex-col border-[3px] border-black bg-white shadow-[5px_5px_0px_#000] hover:shadow-[2px_2px_0px_#000] hover:translate-x-[3px] hover:translate-y-[3px] transition-all overflow-hidden">
                    <div
                      className="flex items-center justify-between px-3 py-1.5 border-b-[2px] border-black shrink-0"
                      style={{ backgroundColor: accent }}
                    >
                      <div className="flex gap-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-white/30 border border-black" />
                        <div className="w-2.5 h-2.5 rounded-full bg-white/30 border border-black" />
                        <div className="w-2.5 h-2.5 rounded-full bg-white/30 border border-black" />
                      </div>
                      <span className="text-[8px] font-black text-white uppercase tracking-widest">0{i + 1}</span>
                    </div>

                    <div className="p-3 md:p-4 flex flex-col flex-1 gap-2">
                      <h3 className="text-sm md:text-base font-black tracking-wide leading-snug text-black">
                        {project.title}
                      </h3>
                      <p className="text-black/70 text-xs font-medium leading-snug flex-1">
                        {project.description}
                      </p>

                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-auto inline-flex items-center gap-1.5 self-start bg-black text-white text-[9px] font-black uppercase tracking-widest px-3 py-1.5 border-[2px] border-black shadow-[2px_2px_0px_rgba(0,0,0,0.25)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                        >
                          {isGithub(project.link) ? (
                            <FiGithub className="w-3 h-3" />
                          ) : (
                            <FiExternalLink className="w-3 h-3" />
                          )}
                          {isGithub(project.link) ? "GitHub" : "View"}
                        </a>
                      ) : (
                        <span className="mt-auto text-[9px] font-black uppercase tracking-widest text-black/40">
                          Link coming soon
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
