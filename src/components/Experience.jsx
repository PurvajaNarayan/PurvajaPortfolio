import { motion, useMotionValue, useTransform, useSpring, useInView, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { FiClock, FiCode, FiDatabase, FiGlobe, FiLayers } from "react-icons/fi";
import { SiReact, SiNextdotjs, SiNodedotjs, SiTypescript, SiPython, SiFastapi, SiPostgresql } from "react-icons/si";
import { FaAws } from "react-icons/fa";

const experiences = [

  {
    company: "Northeastern University",
    role: "Career Advisor | IT Assistant",
    period: "Dec 2024 - August 2026",
    skills: ["Career Coaching", "Technical Interview Prep", "LeetCode", "Mentorship", "Event Organization"],
    color: "bg-[#0ea5e9]",
    textColor: "text-white",
    bullets: [
      "Automated CPT authorization requests for ~1,000 students using Copilot Studio, SharePoint, and Power Automate",
      "Hosted career workshops and speaker events across Boston, Seattle, and Miami campuses",
      "Led weekly LeetCode sessions on core DSA patterns for graduate students",
      "Coached 20+ graduate students weekly through resume reviews and mock interviews",
    ],
  },
  {
    company: "Chewy",
    role: "Software (AI) Developer Intern",
    period: "Jun 2025 - Dec 2025",
    skills: ["Python", "multi-LLM Orchestration", "Docker", "RAG", "React", "FastAPI"],
    color: "bg-[#f97316]",
    textColor: "text-white",
    bullets: [
      "Reduced manual data entry for 12k+ weekly prescriptions via structured pre-fills, by spearheading an agentic multi-LLM & CV pipeline (fine-tuned multimodal LLMs, prompt engineering, model versioning) that normalized inconsistent prescriptions",
      "Recovered otherwise-unparseable scans at a 98% recovery rate by engineering a CV preprocessing layer in OpenCV, NumPy, PyTorch (orientation detection, quality classification, adaptive sharpening) with latency, cost, and token optimization",
      "Cut vet review time from 72h to 6h, driving 80% vet adoption and Chewy's AI Innovator award, by launching a knowledge-graph RAG chatbot on AWS and approval recommendation system (XGBoost, 95.5% accuracy)",
      "Scaled the pipeline to process 1000+ documents in parallel, producing results in 30 seconds, by architecting AWS infrastructure (SageMaker, BedRock, EKS, DynamoDB, Terraform, Docker, Jenkins, Grafana)",
      // "Integrated AI services into the full-stack B2B SaaS platform (React, Python, GraphQL), shipping in 3 months",
    ],
  },
  {
    company: "Mercedes Benz R&D",
    role: "Software Engineer",
    period: "Apr 2023 – Aug 2024",
    skills: ["Java", "AWS", "React", "Node.js", "PostgreSQL", "Docker"],
    color: "bg-[#facc15]",
    textColor: "text-black",
    bullets: [
      "Created an automated testing framework with GitHub Copilot that reduced A/B testing time by 80%",
      "Achieved 15ms latency improvement, by re-architecting a monolith Java 5 into Spring Boot microservices on AWS (EKS, ECS, S3) with Docker containerization and Terraform IaC",
      "Saved Euro 5K annually by migrating on-prem Fleet telemetry data to AWS with database migration (SQL), DB optimization, caching strategies and storage alternatives, enabling faster data retrieval for multiple users globally",
      "Eliminated system crashes and downtime by engineering fault-tolerant distributed processing with Saga-pattern transactions, multi-threaded request handling, parallel batch processing with Grafana monitoring"

    ],
  },
];

const CountUp = ({ to, suffix = "", delay = 0 }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = to / (duration / 16);
    const timer = setTimeout(() => {
      const handle = setInterval(() => {
        start += increment;
        if (start >= to) { setCount(to); clearInterval(handle); }
        else setCount(Math.floor(start));
      }, 16);
      return () => clearInterval(handle);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [to, isInView, delay]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
};

const TiltCard = ({ children, className = "" }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, perspective: 1000, transformStyle: "preserve-3d" }}
      className={`relative ${className}`}
    >
      <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  );
};

export default function Experience() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [viewportH, setViewportH] = useState(800);
  const [step, setStep] = useState(0);
  const lastH = useRef(0);
  const shiftMV = useMotionValue(0);
  const strideMV = useMotionValue(0);
  const count = experiences.length;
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
    <section id="experience" className="relative w-full bg-white border-y-[3px] border-black">
      {/* Mobile — pinned horizontal slider */}
      <div ref={sectionRef} className="md:hidden relative" style={{ height: viewportH + stepsTotal * stepPx }}>
      <div className="sticky top-0 h-svh overflow-hidden flex flex-col pt-20 pb-5">
        {/* Grid backdrop */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
          <svg width="100%" height="100%">
            <pattern id="experienceGrid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="black" strokeWidth="2" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#experienceGrid)" />
          </svg>
        </div>

        {/* Title */}
        <div className="max-w-7xl w-full mx-auto px-6 relative z-10 mb-4 md:mb-5 shrink-0">
          <div className="flex flex-row items-end justify-between gap-4 border-b-[3px] border-black pb-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-3 bg-white border-[2.5px] border-black px-4 py-1 shadow-[4px_4px_0px_#000]">
                <span className="w-2 h-2 bg-[#0ea5e9] animate-pulse" />
                <p className="text-black text-[11px] font-black tracking-[0.4em] uppercase">SYSTEM.LOG / EXPERIENCE</p>
              </div>
              <h2
                className="text-black font-black uppercase leading-[0.85] tracking-tighter"
                style={{ fontFamily: "Impact, sans-serif", fontSize: "clamp(2rem, 6vw, 3.75rem)" }}
              >
                EXPERIENCE <span className="text-[#0ea5e9]">HIGHLIGHTS</span>
              </h2>
            </div>
            <p className="hidden sm:block text-black/60 text-[10px] font-black uppercase tracking-[0.3em] pb-1">
              Scroll down
            </p>
          </div>
        </div>

        {/* Horizontal track — slides as the page scrolls */}
        <div className="relative z-10 flex-1 min-h-0">
          <motion.div
            ref={trackRef}
            style={{
              x,
              touchAction: "pan-y",
              willChange: "transform",
              paddingLeft: "max(1.5rem, calc((100vw - 80rem) / 2 + 1.5rem))",
              paddingRight: "1.5rem",
            }}
            className="flex gap-8 h-full w-max items-stretch pb-2 pr-2"
          >
            {experiences.map((exp, i) => (
              <div key={i} className="relative w-[calc(100vw-3rem)] shrink-0 h-full pr-2 pb-2">
                <div className={`${exp.color} border-[4px] border-black p-4 md:p-6 shadow-[6px_6px_0px_#000] relative overflow-hidden h-full flex flex-col`}>
                  {/* Period badge */}
                  <div className="mb-2 md:mb-3">
                    <div className="bg-black text-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] inline-block">
                      {exp.period}
                    </div>
                  </div>
                  {/* Company + role */}
                  <h4 className={`text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none mb-1 ${exp.textColor}`} style={{ fontFamily: "Impact, sans-serif" }}>
                    {exp.company}
                  </h4>
                  <p className={`${exp.textColor} font-black text-[10px] uppercase tracking-[0.1em] mb-3 opacity-70`}>
                    {exp.role}
                  </p>
                  {/* Bullet points */}
                  <ul className="space-y-1.5 md:space-y-2 mb-3 md:mb-4 flex-1 min-h-0 overflow-y-auto">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className={`flex items-start gap-2 text-[11px] md:text-xs font-medium leading-snug ${exp.textColor === "text-black" ? "text-black/80" : "text-white/90"}`}>
                        <span className={`mt-[3px] w-1.5 h-1.5 rounded-full flex-shrink-0 ${exp.textColor === "text-black" ? "bg-black" : "bg-white"}`} />
                        {b}
                      </li>
                    ))}
                  </ul>
                  {/* Skill pills */}
                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {exp.skills.slice(0, 5).map((skill, j) => (
                      <span key={j} className={`text-[9px] font-black border-[2px] px-2 py-1 uppercase tracking-wider ${exp.textColor === "text-black" ? "text-black/60 border-black/30" : "text-white/60 border-white/20"}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                  {/* Background number */}
                  <div className={`absolute -bottom-6 -right-6 text-9xl font-black opacity-10 select-none pointer-events-none rotate-12 ${exp.textColor}`} style={{ fontFamily: "Impact, sans-serif" }}>
                    {i + 1}
                  </div>
                </div>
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
              className={`w-2 rounded-full border-[1.5px] border-black transition-all duration-300 ${k === step ? "h-6 bg-[#0ea5e9]" : "h-2 bg-white"}`}
            />
          ))}
        </div>
      </div>
      </div>

      {/* Laptop / desktop — original 3-column layout */}
      <div className="hidden md:block relative py-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
          <svg width="100%" height="100%">
            <pattern id="experienceGridDesktop" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="black" strokeWidth="2" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#experienceGridDesktop)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 mb-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b-[3px] border-black pb-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3 bg-white border-[2.5px] border-black px-4 py-1 shadow-[4px_4px_0px_#000]">
                <span className="w-2 h-2 bg-[#0ea5e9] animate-pulse" />
                <p className="text-black text-[11px] font-black tracking-[0.4em] uppercase">SYSTEM.LOG / EXPERIENCE</p>
              </div>
              <h2
                className="text-black font-black uppercase leading-[0.85] tracking-tighter"
                style={{ fontFamily: "Impact, sans-serif", fontSize: "clamp(2.5rem, 7vw, 4.5rem)" }}
              >
                EXPERIENCE <span className="text-[#0ea5e9]">HIGHLIGHTS</span>
              </h2>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, type: "spring", stiffness: 100 }}
                className="relative"
              >
                <div className={`${exp.color} border-[4px] border-black p-6 shadow-[8px_8px_0px_#000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all relative overflow-hidden h-full flex flex-col`}>
                  <div className="mb-3">
                    <div className="bg-black text-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] inline-block">
                      {exp.period}
                    </div>
                  </div>
                  <h4 className={`text-4xl font-black uppercase tracking-tighter leading-none mb-1 ${exp.textColor}`} style={{ fontFamily: "Impact, sans-serif" }}>
                    {exp.company}
                  </h4>
                  <p className={`${exp.textColor} font-black text-[10px] uppercase tracking-[0.1em] mb-4 opacity-70`}>
                    {exp.role}
                  </p>
                  <ul className="space-y-2 mb-5 flex-1">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className={`flex items-start gap-2 text-[11px] font-medium leading-snug ${exp.textColor === "text-black" ? "text-black/80" : "text-white/90"}`}>
                        <span className={`mt-[3px] w-1.5 h-1.5 rounded-full flex-shrink-0 ${exp.textColor === "text-black" ? "bg-black" : "bg-white"}`} />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.slice(0, 5).map((skill, j) => (
                      <span key={j} className={`text-[9px] font-black border-[2px] px-2 py-1 uppercase tracking-wider ${exp.textColor === "text-black" ? "text-black/60 border-black/30" : "text-white/60 border-white/20"}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className={`absolute -bottom-6 -right-6 text-9xl font-black opacity-10 select-none pointer-events-none rotate-12 ${exp.textColor}`} style={{ fontFamily: "Impact, sans-serif" }}>
                    {i + 1}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
