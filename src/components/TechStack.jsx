import { useState } from "react";
import { motion } from "framer-motion";
import {
  SiPython, SiReact, SiTypescript, SiJavascript, SiTailwindcss,
  SiNodedotjs, SiNextdotjs, SiPostgresql, SiDocker, SiGithub,
  SiFastapi, SiLangchain, SiPytorch, SiHuggingface,
} from "react-icons/si";
import { FaAws, FaRobot } from "react-icons/fa";
import { HiCode } from "react-icons/hi";

const crosswordWords = [
  { r: 0, c: 2, word: "PYTHON",     dir: "h", num: 1,  icon: <SiPython />,     color: "#3776AB" },
  { r: 0, c: 2, word: "PYTORCH",    dir: "v", num: 2,  icon: <SiPytorch />,    color: "#EE4C2C" },
  { r: 0, c: 8, word: "REACT",      dir: "v", num: 3,  icon: <SiReact />,      color: "#61DAFB" },
  { r: 2, c: 5, word: "JAVASCRIPT", dir: "h", num: 4,  icon: <SiJavascript />, color: "#F7DF1E" },
  { r: 4, c: 1, word: "LANGCHAIN",  dir: "h", num: 5,  icon: <SiLangchain />,  color: "#00A67E" },
  { r: 4, c: 9, word: "NODE",       dir: "v", num: 6,  icon: <SiNodedotjs />,  color: "#339933" },
  { r: 6, c: 3, word: "FASTAPI",    dir: "h", num: 7,  icon: <SiFastapi />,    color: "#009688" },
  { r: 6, c: 9, word: "DOCKER",     dir: "v", num: 8,  icon: <SiDocker />,     color: "#2496ED" },
  { r: 8, c: 2, word: "NEXTJS",     dir: "h", num: 9,  icon: <SiNextdotjs />,  color: "#000000" },
  { r: 8, c: 8, word: "AWS",        dir: "v", num: 10, icon: <FaAws />,        color: "#FF9900" },
  { r: 10, c: 0, word: "TAILWIND",  dir: "h", num: 11, icon: <SiTailwindcss />,color: "#06B6D4" },
  { r: 10, c: 7, word: "POSTGRES",  dir: "v", num: 12, icon: <SiPostgresql />, color: "#4169E1" },
  { r: 12, c: 3, word: "TYPESCRIPT",dir: "h", num: 13, icon: <SiTypescript />, color: "#3178C6" },
  { r: 1, c: 14, word: "GITHUB",    dir: "v", num: 14, icon: <SiGithub />,     color: "#24292E" },
  { r: 7, c: 12, word: "RAG",       dir: "h", num: 15, icon: <FaRobot />,      color: "#7B2FBE" },
  { r: 0, c: 16, word: "HUGGING",   dir: "v", num: 16, icon: <SiHuggingface />,color: "#FF9A00" },
  { r: 5, c: 15, word: "RESTAPI",   dir: "h", num: 17, icon: <HiCode />,       color: "#ff5500" },
];

export default function TechStack() {
  const [hoveredWord, setHoveredWord] = useState(null);

  const ROWS = 14;
  const COLS = 24;

  const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));

  crosswordWords.forEach(({ r, c, dir, word, num, color, icon }) => {
    const upper = word.toUpperCase();
    for (let i = 0; i < upper.length; i++) {
      const currR = dir === "v" ? r + i : r;
      const currC = dir === "h" ? c + i : c;
      if (currR < ROWS && currC < COLS) {
        const existing = grid[currR][currC];
        grid[currR][currC] = {
          char: upper[i],
          num: (i === 0 || existing?.num) ? (existing?.num || num) : undefined,
          color,
          icon: (i === 0 || existing?.icon) ? (existing?.icon || icon) : undefined,
        };
      }
    }
  });

  const CrossedCircle = () => (
    <div className="w-2/3 h-2/3 border border-black/20 rounded-full relative flex items-center justify-center opacity-30">
      <div className="absolute w-[1px] h-full bg-black/20 rotate-45" />
      <div className="absolute w-[1px] h-full bg-black/20 -rotate-45" />
    </div>
  );

  return (
    <div id="tech-stack" className="w-full bg-[#EAEAEA] font-mono text-black pb-24 md:pb-32 relative overflow-hidden selection:bg-black selection:text-white">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none mix-blend-multiply"
        style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/concrete-wall-2.png')" }} />

      <div className="max-w-[1450px] px-4 md:px-12 mx-auto relative z-10 flex flex-col items-center py-24 md:py-32">

        {/* Desktop header */}
        <div className="hidden md:flex w-full justify-between items-center mb-12 px-10">
          <div className="text-[14px] font-bold tracking-widest flex items-center gap-4 uppercase">
            <span className="w-2 h-2 border border-black rounded-full" />
            Technical Archive
          </div>
          <div className="flex items-center gap-12 font-bold tracking-tighter text-sm">
            <span>#2026.V1</span>
            <div className="w-10 h-[2px] bg-black" />
          </div>
        </div>

        {/* Mobile heading */}
        <div className="block md:hidden text-center mb-8 px-4">
          <h2 className="text-4xl font-black uppercase tracking-tighter" style={{ fontFamily: "Impact, sans-serif" }}>TECH STACK.</h2>
          <p className="text-xs font-bold tracking-widest text-black/50 mt-2 uppercase">Technical Archive / 2026</p>
        </div>

        {/* Crossword + title */}
        <div className="hidden md:flex relative w-full items-start justify-center gap-8 md:gap-16">
          {/* Vertical title */}
          <div className="h-full flex flex-col justify-start pt-12">
            <div
              className="text-[4rem] md:text-[6.5rem] lg:text-[7.5rem] font-bold tracking-tighter leading-none whitespace-nowrap rotate-180"
              style={{ writingMode: "vertical-rl", textOrientation: "mixed", fontFamily: "Impact, sans-serif" }}
            >
              TECH STACK.
            </div>
          </div>

          {/* Grid */}
          <div className="flex-1 max-w-[1000px]">
            <div
              className="grid border-[2px] border-black bg-black p-[2px] shadow-[15px_15px_0px_rgba(0,0,0,1)]"
              style={{
                gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
                width: "100%",
                aspectRatio: `${COLS} / ${ROWS}`,
              }}
            >
              {grid.map((row, rIdx) =>
                row.map((cell, cIdx) => {
                  const hovered = hoveredWord && crosswordWords.find((w) => w.num === hoveredWord);
                  const isCurrentHovered = hovered && hovered.word.toUpperCase().split("").some((_, i) => {
                    const curR = hovered.dir === "v" ? hovered.r + i : hovered.r;
                    const curC = hovered.dir === "h" ? hovered.c + i : hovered.c;
                    return curR === rIdx && curC === cIdx;
                  });
                  const isDecorative = !cell && rIdx % 5 === 0 && cIdx % 7 === 0;

                  return (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      className={`relative border-[0.5px] border-black/10 flex items-center justify-center transition-all duration-300
                        ${cell ? "bg-white" : "bg-black"}
                        ${isCurrentHovered ? "z-30 scale-[1.05] shadow-xl" : ""}`}
                      onMouseEnter={() => cell?.num && setHoveredWord(cell.num)}
                      onMouseLeave={() => setHoveredWord(null)}
                    >
                      {cell ? (
                        <>
                          <span className="text-[1.5vw] md:text-[16px] font-black tracking-tighter select-none" style={{ color: "#000" }}>
                            {cell.char}
                          </span>
                          {cell.num && (
                            <span className="absolute top-[1px] left-[2px] text-[0.7vw] md:text-[7px] font-black leading-none text-black">
                              {cell.num}
                            </span>
                          )}
                          {isCurrentHovered && cell.icon && (
                            <div className="absolute inset-0 bg-black/5 flex items-center justify-center pointer-events-none">
                              <div className="scale-[1.5] opacity-10 blur-[1px]">{cell.icon}</div>
                            </div>
                          )}
                        </>
                      ) : isDecorative ? (
                        <CrossedCircle />
                      ) : null}
                    </div>
                  );
                })
              )}
            </div>

            <div className="w-full flex justify-end gap-12 mt-12 font-mono text-[10px] md:text-[12px] opacity-70">
              <div className="max-w-[200px]">
                <span className="font-bold block mb-1">PILOT #1</span>
                An Anthology of Professional Technologies curated for AI & Modern Web Architecture, 2026.
              </div>
              <div className="w-24 h-[1px] bg-black self-end" />
            </div>
          </div>
        </div>

        {/* Icon Vault */}
        <div className="w-full mt-8 md:mt-32 border-t-2 border-black pt-12 md:pt-16">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {crosswordWords.map((word, idx) => (
              <motion.div
                key={`vault-${idx}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-2 group cursor-crosshair"
                onMouseEnter={() => setHoveredWord(word.num)}
                onMouseLeave={() => setHoveredWord(null)}
              >
                <div
                  className="p-3 md:p-5 border-2 border-black bg-white transition-all duration-300 shadow-[4px_4px_0px_rgba(0,0,0,1)] group-hover:-translate-y-1 group-hover:shadow-[8px_8px_0px_rgba(0,0,0,1)]"
                  style={hoveredWord === word.num ? { backgroundColor: `${word.color}22`, borderColor: word.color } : {}}
                >
                  <div className="text-2xl md:text-4xl transition-all duration-300" style={{ color: word.color }}>
                    {word.icon}
                  </div>
                </div>
                <span className="text-[8px] font-black uppercase tracking-[0.1em]">{word.word}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
