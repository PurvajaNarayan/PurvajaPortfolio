import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Web3Forms access keys are designed to be public (they only allow sending to your inbox)
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "12a832ca-82ae-414c-a52b-73de4d2e8122";

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    // Give up after 10s so the button never hangs
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
      const data = Object.fromEntries(new FormData(formRef.current));
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio message from ${data.first_name} ${data.last_name}`,
          from_name: "Portfolio Contact Form",
          name: `${data.first_name} ${data.last_name}`,
          email: data.email,
          message: data.message,
          botcheck: data.botcheck || "",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || "Failed");
      setStatus("sent");
      formRef.current.reset();
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
    }
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="w-full bg-[#111111] py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 md:mb-16 border-b-[3px] border-white/10 pb-8 md:pb-12"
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

        <div className="max-w-2xl">

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {/* Spam trap — hidden from real users */}
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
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
