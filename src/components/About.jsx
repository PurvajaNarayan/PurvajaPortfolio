import { motion } from "framer-motion";

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "3+", label: "Hackathons" },
  { value: "10+", label: "Projects Built" },
];

const dna = ["AI Engineering", "Full-Stack Dev", "ML Systems", "Python", "React", "NLP", "LLMs", "Data Science"];

export default function About() {
  return (
    <section id="about" className="w-full bg-white py-24 md:py-32 border-y-[3px] border-black">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-start justify-between mb-20 gap-12 border-b-[3px] border-black pb-12"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 bg-white border-[2.5px] border-black px-4 py-1 shadow-[4px_4px_0px_#000]">
              <span className="w-2 h-2 bg-[#f97316] animate-pulse" />
              <p className="text-black text-[11px] font-black tracking-[0.4em] uppercase">ABOUT.ME / PROFILE</p>
            </div>
            <h2
              className="font-black uppercase leading-[0.85] tracking-tighter text-black"
              style={{ fontFamily: "Impact, sans-serif", fontSize: "clamp(3.5rem, 10vw, 6.5rem)" }}
            >
              WHO AM I
            </h2>
          </div>
          <p className="text-black max-w-sm font-black uppercase text-xs border-l-4 border-black pl-6 pt-4 leading-relaxed bg-[#ffff00] p-4 shadow-[6px_6px_0px_#000] italic">
            MS in AI at Northeastern University. Software AI Developer Intern at Chewy. I build systems that think, reason, and create.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left — retro window */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Window chrome */}
            <div className="border-[3px] border-black shadow-[8px_8px_0px_#000]">
              <div className="bg-black px-4 py-2 flex items-center gap-2 border-b-[3px] border-black">
                <div className="w-3 h-3 rounded-full bg-red-500 border border-black" />
                <div className="w-3 h-3 rounded-full bg-yellow-400 border border-black" />
                <div className="w-3 h-3 rounded-full bg-green-500 border border-black" />
                <span className="ml-4 text-white text-[10px] font-black tracking-widest uppercase">purvaja.profile</span>
              </div>
              <div className="p-8 bg-white">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8 border-b-[2px] border-black pb-8">
                  {stats.map(({ value, label }) => (
                    <div key={label} className="text-center">
                      <div className="text-3xl font-black text-black tracking-tighter" style={{ fontFamily: "Impact, sans-serif" }}>{value}</div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-black/50 mt-1">{label}</div>
                    </div>
                  ))}
                </div>

                <p className="text-black text-sm font-medium leading-relaxed mb-6">
                  I'm a <span className="font-black bg-[#f97316] text-white px-1">graduate AI student</span> at Northeastern University, building real-world products at the intersection of machine learning and software engineering. Currently interning at <span className="font-black bg-[#ffff00] px-1">Chewy</span> as a Software AI Developer.
                </p>
                <p className="text-black text-sm font-medium leading-relaxed mb-8">
                  I'm passionate about <span className="font-black underline decoration-[#f97316] decoration-2">LLMs</span>, <span className="font-black underline decoration-[#f97316] decoration-2">RAG systems</span>, and building AI tools that solve real problems. When I'm not training models, I'm building full-stack applications.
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

          {/* Right — ID badge style card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* ID Badge */}
            <div className="border-[3px] border-black shadow-[8px_8px_0px_#000] bg-[#f97316] p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 text-[120px] font-black text-white/10 leading-none select-none pointer-events-none" style={{ fontFamily: "Impact, sans-serif" }}>
                AI
              </div>
              <div className="relative z-10">
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-white/70 mb-2">NORTHEASTERN UNIVERSITY</div>
                <div className="text-4xl font-black text-white leading-none tracking-tighter mb-1" style={{ fontFamily: "Impact, sans-serif" }}>
                  PURVAJA
                </div>
                <div className="text-xl font-black text-white/80 tracking-tighter mb-4">NARAYANA</div>
                <div className="bg-white/20 border-[2px] border-white/40 px-3 py-1 inline-block text-[10px] font-black uppercase tracking-widest text-white mb-6">
                  MS in Artificial Intelligence
                </div>
                <div className="flex flex-col gap-1 text-white/90 text-xs font-bold">
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-white rounded-full" /> Software AI Developer @ Chewy</div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-white rounded-full" /> AI Engineer & Full-Stack Developer</div>
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-white rounded-full" /> Boston, MA</div>
                </div>
              </div>
            </div>

            {/* Currently building */}
            <div className="border-[3px] border-black shadow-[8px_8px_0px_#000] bg-[#ccff00] p-6">
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-black/60 mb-3">CURRENTLY BUILDING</div>
              <ul className="space-y-2">
                {[
                  "AI-powered features at Chewy using LLMs",
                  "RAG pipelines for intelligent search",
                  "Full-stack apps with React + FastAPI",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm font-black text-black">
                    <span className="w-2 h-2 bg-black rounded-full mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
