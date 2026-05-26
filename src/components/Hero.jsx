import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring, useMotionValueEvent } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { HiDownload } from "react-icons/hi";

const messages = [
  "Welcome to my portfolio",
  "I build AI-powered products",
  "Let's build something great →",
];

const AnimatedText = ({ text }) => {
  const words = text.split(" ");
  return (
    <motion.span
      className="flex flex-wrap justify-center gap-x-1"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.05 } },
        exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 10, scale: 0.8, rotate: -5 },
            visible: { opacity: 1, y: 0, scale: 1, rotate: 0 },
            exit: { opacity: 0, y: -10, scale: 0.8, rotate: 5 },
          }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="inline-block origin-center"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default function Hero() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [easterEgg, setEasterEgg] = useState(null);
  const containerRef = useRef(null);
  const pokeCountRef = useRef(0);
  const pokeTimerRef = useRef(null);
  const easterEggTimerRef = useRef(null);
  const idleTimerRef = useRef(null);

  useEffect(() => {
    if (messageIndex < messages.length - 1) {
      const t = setTimeout(() => setMessageIndex((p) => p + 1), 3000);
      return () => clearTimeout(t);
    }
  }, [messageIndex]);

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Idle easter egg
  useEffect(() => {
    const resetIdle = () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (easterEgg === "idle") setEasterEgg(null);
      idleTimerRef.current = setTimeout(() => setEasterEgg("idle"), 20000);
    };
    resetIdle();
    window.addEventListener("mousemove", resetIdle);
    window.addEventListener("keydown", resetIdle);
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      window.removeEventListener("mousemove", resetIdle);
      window.removeEventListener("keydown", resetIdle);
    };
  }, [easterEgg]);

  const triggerEasterEgg = (type) => {
    setEasterEgg(type);
    if (easterEggTimerRef.current) clearTimeout(easterEggTimerRef.current);
    easterEggTimerRef.current = setTimeout(() => setEasterEgg(null), 4000);
  };

  const handleCharacterClick = () => {
    pokeCountRef.current += 1;
    if (pokeTimerRef.current) clearTimeout(pokeTimerRef.current);
    if (pokeCountRef.current >= 3) {
      pokeCountRef.current = 0;
      triggerEasterEgg("poke");
    } else {
      pokeTimerRef.current = setTimeout(() => { pokeCountRef.current = 0; }, 1500);
    }
  };

  // Parallax
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const socialY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const socialOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Mouse parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 60, damping: 20 });
  const mouseY = useSpring(rawMouseY, { stiffness: 60, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawMouseX.set(((e.clientX - rect.left - rect.width / 2) / rect.width) * 22);
    rawMouseY.set(((e.clientY - rect.top - rect.height / 2) / rect.height) * 12);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { rawMouseX.set(0); rawMouseY.set(0); }}
      className="relative w-full h-[100svh] min-h-[560px] bg-white overflow-hidden flex flex-col justify-between pt-10 pb-16 px-6 lg:px-12 selection:bg-[#f97316] selection:text-white"
    >
      {/* SVG pencil filter */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <filter id="pencil-sketch">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* Giant Background Name */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="absolute inset-0 flex flex-col items-center justify-center z-0 pointer-events-none select-none overflow-hidden pb-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-between w-full max-w-[85%] md:max-w-[75%] lg:max-w-[65%] z-20 relative text-[#f97316] font-black tracking-widest text-[10px] sm:text-xs md:text-sm uppercase mb-2 md:mb-6"
        >
          <span>AI Engineer</span>
          <span>MSAI @ Northeastern</span>
          <span>Full-Stack Developer</span>
        </motion.div>

        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-[22vw] md:text-[24vw] font-black text-[#f97316] leading-none tracking-tighter"
          style={{
            fontFamily: "Impact, system-ui, sans-serif",
            transform: "scaleY(1.3)",
            WebkitTextStroke: "2px #f97316",
          }}
        >
          PURVAJA
        </motion.h1>
      </motion.div>

      {/* Easter egg — idle */}
      <AnimatePresence>
        {easterEgg === "idle" && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute bottom-[38%] right-[3%] lg:right-[12%] z-50 pointer-events-none hidden sm:block"
          >
            <div className="bg-white border-[3px] border-black shadow-[4px_4px_0px_#000] px-4 py-3 text-xs font-black text-black max-w-[160px] text-center leading-snug rounded-xl">
              Hey… you still there? 👋
              <div className="absolute bottom-[-14px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-[10px] border-x-transparent border-t-[14px] border-t-black" />
              <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-[7px] border-x-transparent border-t-[10px] border-t-white" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Easter egg — poke */}
      <AnimatePresence>
        {easterEgg === "poke" && (
          <motion.div
            initial={{ scale: 0, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: -4 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            className="absolute bottom-[42%] right-[3%] lg:right-[10%] z-50 pointer-events-none hidden sm:block"
          >
            <div className="bg-[#f97316] border-[3px] border-black shadow-[4px_4px_0px_#000] px-4 py-3 text-xs font-black text-white max-w-[160px] text-center leading-snug rounded-xl">
              Okay okay, stop! 😤
              <div className="absolute bottom-[-14px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-[10px] border-x-transparent border-t-[14px] border-t-black" />
              <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-[7px] border-x-transparent border-t-[10px] border-t-[#f97316]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Speech bubble / CTA */}
      <motion.div
        initial={{ scale: 0, rotate: 10 }}
        animate={{ scale: 1, rotate: -5 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.8 }}
        className="absolute top-[28%] md:top-[35%] right-[3%] lg:right-[5%] z-40"
      >
        <div
          className={`p-2.5 md:p-3 rounded-2xl text-[10px] md:text-xs font-black relative w-[115px] md:w-[150px] min-h-[70px] md:min-h-[80px] flex items-center justify-center text-center leading-snug border-[3px] cursor-pointer
            ${hasScrolled
              ? "bg-black text-white border-white shadow-[4px_4px_0px_#fff]"
              : "bg-white text-black border-black shadow-[4px_4px_0px_#000]"
            }`}
        >
          <AnimatePresence mode="wait">
            <AnimatedText key={messageIndex} text={messages[messageIndex]} />
          </AnimatePresence>
          {/* Bubble tail */}
          <div className={`absolute top-1/2 -left-[14px] -translate-y-1/2 w-0 h-0 border-y-[10px] border-y-transparent border-r-[14px] ${hasScrolled ? "border-r-white" : "border-r-black"}`}>
            <div className={`absolute -top-[6px] -right-[13px] w-0 h-0 border-y-[6px] border-y-transparent border-r-[10px] ${hasScrolled ? "border-r-black" : "border-r-white"}`} />
          </div>
        </div>
      </motion.div>

      {/* Abstract character placeholder */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={easterEgg === "poke"
          ? { y: 0, opacity: 1, x: [0, -10, 12, -8, 6, 0], rotate: [0, -3, 3, -2, 0] }
          : { y: 0, opacity: 1 }
        }
        style={{ x: mouseX, rotateY: mouseX, rotateX: mouseY }}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        onClick={handleCharacterClick}
        className="absolute bottom-0 right-0 z-20 w-full md:w-[60%] lg:w-[50%] h-[70%] pointer-events-auto flex items-end justify-end pr-4 lg:pr-8 cursor-pointer opacity-20 sm:opacity-60 md:opacity-100"
      >
        {/* Decorative abstract shape as placeholder */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
          <div className="absolute inset-0 border-[4px] border-[#f97316]/30 rounded-full" />
          <div className="absolute inset-8 border-[3px] border-black/10 rounded-full" />
          <div className="absolute inset-16 bg-[#f97316]/10 rounded-full flex items-center justify-center">
            <span className="text-6xl md:text-8xl font-black text-[#f97316]/20 select-none" style={{ fontFamily: "Impact, sans-serif" }}>
              PN
            </span>
          </div>
        </div>
      </motion.div>

      {/* Bottom socials */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        style={{ y: socialY, opacity: socialOpacity }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="relative z-20 w-full max-w-7xl mx-auto flex flex-col justify-end h-full pointer-events-none"
      >
        <div className="flex flex-col sm:flex-row sm:items-center items-start gap-6 sm:gap-12 lg:gap-32 pointer-events-auto w-full">
          <p className="max-w-[240px] sm:max-w-[280px] md:max-w-md text-[#f97316] text-xl sm:text-2xl md:text-3xl leading-relaxed font-bold tracking-tight font-caveat">
            &quot;Building intelligent systems, one commit at a time.&quot;
          </p>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0 ml-auto sm:ml-0">
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#f97316] text-white text-[10px] font-black tracking-widest px-4 py-2 border-[3px] border-black shadow-[3px_3px_0px_#000] hover:shadow-[1px_1px_0px_#000] transition-all duration-200 uppercase cursor-pointer"
              style={{ borderRadius: "255px 15px 225px 15px/15px 225px 15px 255px" }}
            >
              Get in touch
            </motion.a>

            {[
              { Icon: FiLinkedin, href: "https://www.linkedin.com/in/purvajanarayana/", label: "LinkedIn", color: "#0A66C2" },
              { Icon: FiGithub, href: "https://github.com/PurvajaNarayan", label: "GitHub", color: "#333333" },
              { Icon: FiMail, href: "mailto:purvaja@northeastern.edu", label: "Email", color: "#EA4335" },
              { Icon: HiDownload, href: "/resume.pdf", label: "Resume", color: "#f97316" },
            ].map(({ Icon, href, label, color }, idx) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                initial={{ rotate: ([-4, 3, -2, 2])[idx] ?? 0 }}
                whileHover={{ scale: 1.15, rotate: [null, -10, 10, -5, 5, 0], transition: { duration: 0.4 } }}
                whileTap={{ scale: 0.95 }}
                className="relative group flex items-center justify-center w-12 h-12 md:w-14 md:h-14 border-[3px] bg-white/20 hover:bg-white transition-colors shadow-sm cursor-pointer"
                style={{
                  color,
                  borderColor: color,
                  filter: "url(#pencil-sketch)",
                  borderRadius: "255px 15px 225px 15px/15px 225px 15px 255px",
                }}
              >
                <Icon className="w-6 h-6 md:w-7 md:h-7 stroke-[2.5]" />
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
