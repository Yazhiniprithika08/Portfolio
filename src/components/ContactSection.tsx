"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio-data";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-28 relative bg-[#050816] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[550px] h-[550px] bg-gradient-to-tr from-[#6c63ff]/20 to-[#00e5ff]/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Outreach & Headline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#00e5ff] px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 inline-block mb-4">
                Initiate Collaboration
              </span>
              <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
                Let&apos;s Build <span className="text-gradient-primary">Something Amazing</span> Together.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 font-normal">
                I am actively seeking Software Engineering, Java Full Stack, and AI/ML opportunities. Whether you have a job offer, technical inquiry, or want to discuss architecture, feel free to reach out!
              </p>
            </div>

            {/* Contact Details Card Stack */}
            <div className="space-y-4 mb-8">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="glass-panel p-4.5 rounded-2xl border border-white/10 glass-panel-hover flex items-center gap-4 text-slate-200 group"
              >
                <div className="p-3 rounded-xl bg-indigo-500/20 text-[#6c63ff] border border-[#6c63ff]/30 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Direct Email</span>
                  <span className="text-sm font-bold text-white group-hover:text-[#00e5ff] transition-colors">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </a>

              <div className="glass-panel p-4.5 rounded-2xl border border-white/10 flex items-center gap-4 text-slate-200">
                <div className="p-3 rounded-xl bg-cyan-500/20 text-[#00e5ff] border border-[#00e5ff]/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Location</span>
                  <span className="text-sm font-bold text-white">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Profiles Bar */}
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all flex items-center gap-2 text-xs font-mono"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Profile</span>
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-slate-900 border border-white/10 text-slate-400 hover:text-[#00e5ff] hover:border-[#00e5ff]/40 transition-all flex items-center gap-2 text-xs font-mono"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Glassmorphic Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/15 shadow-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 flex flex-col items-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 animate-bounce" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-white">Message Transmitted!</h3>
                    <p className="text-sm text-slate-300 max-w-md">
                      Thank you for reaching out! Yazhini will respond to your email prompt promptly.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-4 px-6 py-2.5 rounded-full text-xs font-mono font-bold text-[#00e5ff] bg-cyan-950/60 border border-cyan-500/30 hover:bg-slate-900 transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h3 className="text-xl font-bold text-white mb-2 font-mono flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#00e5ff]" /> Direct Inquiry Form
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alex Morgan"
                          className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#00e5ff] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="alex@company.com"
                          className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#00e5ff] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider">
                        Subject / Topic
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Job Opportunity / Engineering Collaboration"
                        className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#00e5ff] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider">
                        Message Content *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Write your message or inquiry here..."
                        className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#00e5ff] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-2xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#6c63ff] via-indigo-600 to-[#00e5ff] shadow-xl shadow-[#6c63ff]/30 hover:shadow-[#00e5ff]/40 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Transmitting Message...</span>
                      ) : (
                        <>
                          <span>Transmit Message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
