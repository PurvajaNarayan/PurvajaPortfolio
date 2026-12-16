import { motion } from "framer-motion";
import aboutBg from "../assets/aboutbg.webp";

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "2", label: "Publications" },
  { value: "25+", label: "Projects Built" },
];

const dna = ["AI Engineering", "Full-Stack Dev", "MLOps", "Python", "React", "NLP", "LLMs", "Data Science"];

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full border-y-[3px] border-black overflow-hidden"
      style={{
        backgroundImage: `url(${aboutBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — badge + heading */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur border-[2px] border-white/40 px-4 py-1">
              <span className="w-2 h-2 bg-[#f97316] animate-pulse rounded-full" />
              <p className="text-white text-[11px] font-black tracking-[0.4em] uppercase">ABOUT.ME / PROFILE</p>
            </div>
            <h2
              className="font-black uppercase leading-none tracking-tighter text-white"
              style={{
                fontFamily: "Impact, sans-serif",
                fontSize: "clamp(4rem, 10vw, 8rem)",
                textShadow: "6px 6px 0px #f97316",
              }}
            >
              WHO AM I
            </h2>
          </motion.div>

          {/* Right — profile window */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="border-[3px] border-black shadow-[5px_5px_0px_#000] sm:shadow-[8px_8px_0px_#000]">
              <div className="bg-black px-4 py-2 flex items-center gap-2 border-b-[3px] border-black">
                <div className="w-3 h-3 rounded-full bg-red-500 border border-black" />
                <div className="w-3 h-3 rounded-full bg-yellow-400 border border-black" />
                <div className="w-3 h-3 rounded-full bg-green-500 border border-black" />
                <span className="ml-4 text-white text-[10px] font-black tracking-widest uppercase">purvaja.profile</span>
              </div>
              <div className="p-5 sm:p-8 bg-white">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6 sm:mb-8 border-b-[2px] border-black pb-6 sm:pb-8">
                  {stats.map(({ value, label }) => (
                    <div key={label} className="text-center">
                      <div className="text-3xl font-black text-black tracking-tighter" style={{ fontFamily: "Impact, sans-serif" }}>{value}</div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-black/50 mt-1">{label}</div>
                    </div>
                  ))}
                </div>

                <p className="text-black text-sm font-medium leading-relaxed mb-6">
                  I'm an <span className="font-black bg-[#f97316] text-white px-1">AI engineer with a Master's in Artificial Intelligence</span> from Northeastern University, combining a software development foundation with AI/ML and data engineering to build intelligent, scalable systems.
                  Currently seeking <span className="font-black bg-[#f97316] text-white px-1">full-time roles in AI/ML engineering, software development, data engineering, and forward deployed engineering</span>, available to start immediately.
                </p>
                <p className="text-black text-sm font-medium leading-relaxed mb-8">
                  I love building software that integrates ML models into scalable data pipelines, orchestrates multi-LLM workflows, and powers backend services handling AI workloads in production, working directly with users to turn real problems into deployed solutions.
                </p>

                {/* DNA pills */}
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-black/40 mb-3">PROFESSIONAL DNA</p>
                  <div className="flex flex-wrap gap-2">
                    {dna.map((tag) => (
                      <span key={tag} className="text-[10px] font-black border-[2px] border-black px-3 py-1 uppercase tracking-wider bg-white hover:bg-black hover:text-white transition-colors cursor-default">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
