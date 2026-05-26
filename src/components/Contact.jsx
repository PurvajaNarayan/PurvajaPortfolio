import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiMapPin, FiLinkedin, FiGithub } from "react-icons/fi";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY"
      );
      setStatus("sent");
      formRef.current.reset();
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="w-full bg-[#111111] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 border-b-[3px] border-white/10 pb-12"
        >
          <div className="inline-flex items-center gap-3 bg-white/5 border-[2px] border-white/20 px-4 py-1 mb-4">
            <span className="w-2 h-2 bg-[#ffff00] animate-pulse" />
            <p className="text-white/60 text-[11px] font-black tracking-[0.4em] uppercase">CONTACT / LET'S CONNECT</p>
          </div>
          <h2
            className="font-black uppercase leading-[0.85] tracking-tighter text-white"
            style={{ fontFamily: "Impact, sans-serif", fontSize: "clamp(3rem, 9vw, 5.5rem)" }}
          >
            GET IN <span className="text-[#ffff00]">TOUCH</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <p className="text-white/70 text-base font-medium leading-relaxed max-w-sm">
              Open to full-time roles, internships, collaborations, and interesting AI projects. Let's build something together.
            </p>

            <div className="space-y-4">
              {[
                { Icon: FiMail, label: "Email", value: "narayana.pu@northeastern.edu", href: "mailto:narayana.pu@northeastern.edu" },
                { Icon: FiMapPin, label: "Location", value: "Boston, MA", href: null },
                { Icon: FiLinkedin, label: "LinkedIn", value: "/in/purvajanarayana", href: "https://www.linkedin.com/in/purvajanarayana/" },
                { Icon: FiGithub, label: "GitHub", value: "github.com/PurvajaNarayan", href: "https://github.com/PurvajaNarayan" },
              ].map(({ Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 border-[2px] border-white/20 flex items-center justify-center shrink-0">
                    <Icon className="text-[#ffff00] w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40">{label}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" className="text-white font-black text-sm hover:text-[#ffff00] transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white font-black text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <motion.a
              href="https://www.linkedin.com/in/purvajanarayana/"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-block bg-[#ffff00] text-black text-xs font-black uppercase tracking-widest px-6 py-3 border-[2px] border-black shadow-[4px_4px_0px_#fff] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
            >
              Connect on LinkedIn →
            </motion.a>
          </motion.div>

          {/* Right — contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {["first_name", "last_name"].map((name) => (
                  <div key={name} className="flex flex-col gap-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/40">
                      {name === "first_name" ? "First Name" : "Last Name"}
                    </label>
                    <input
                      type="text"
                      name={name}
                      required
                      className="bg-transparent border-b-[2px] border-white/20 focus:border-[#ffff00] text-white text-sm font-medium py-2 outline-none transition-colors placeholder:text-white/20"
                      placeholder={name === "first_name" ? "Jane" : "Doe"}
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="bg-transparent border-b-[2px] border-white/20 focus:border-[#ffff00] text-white text-sm font-medium py-2 outline-none transition-colors placeholder:text-white/20"
                  placeholder="jane@example.com"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="bg-transparent border-b-[2px] border-white/20 focus:border-[#ffff00] text-white text-sm font-medium py-2 outline-none transition-colors resize-none placeholder:text-white/20"
                  placeholder="Hey Purvaja, I'd love to collaborate on..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-4 text-sm font-black uppercase tracking-widest border-[2px] border-black shadow-[4px_4px_0px_#fff] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all
                  ${status === "sent" ? "bg-green-400 text-black" : status === "error" ? "bg-red-500 text-white" : "bg-[#ffff00] text-black"}`}
              >
                {status === "idle" && "Send Message →"}
                {status === "sending" && "Sending..."}
                {status === "sent" && "Message Sent! ✓"}
                {status === "error" && "Error — try again"}
              </motion.button>

              <AnimatePresence>
                {status === "sent" && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-green-400 text-xs font-black uppercase tracking-widest text-center"
                  >
                    Thanks! I'll get back to you soon.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
