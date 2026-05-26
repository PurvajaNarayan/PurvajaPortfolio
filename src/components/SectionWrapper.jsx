import { motion } from "framer-motion";

export default function SectionWrapper({ id, title, children, className = "" }) {
  return (
    <section
      id={id}
      className={`w-full flex flex-col items-center py-24 md:py-32 ${className}`}
    >
      {title && (
        <div className="w-full max-w-7xl mx-auto px-6 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative inline-block"
          >
            <h2
              className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase leading-none tracking-tighter"
              style={{ fontFamily: "Impact, sans-serif", textShadow: "4px 4px 0px #f97316" }}
            >
              {title}
            </h2>
            <div className="h-1 w-full bg-white/50 skew-x-[-6deg] mt-2" />
          </motion.div>
        </div>
      )}
      {children}
    </section>
  );
}
