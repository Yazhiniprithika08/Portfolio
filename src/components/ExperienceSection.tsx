"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, Sparkles, Building2, Code2 } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio-data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-[#00e5ff]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#00e5ff] px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 inline-block mb-3">
            Industry Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work & <span className="text-gradient-purple">Internship History</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Mentored hands-on industry engineering experience creating high-accuracy deep learning systems.
          </p>
        </div>

        {/* Timeline List */}
        <div className="max-w-4xl mx-auto">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pl-8 sm:pl-10 border-l-2 border-purple-500/30 pb-12 last:pb-0"
            >
              {/* Timeline Node Dot */}
              <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-[#050816] border-2 border-[#00e5ff] flex items-center justify-center shadow-lg shadow-[#00e5ff]/40">
                <div className="w-2.5 h-2.5 rounded-full bg-[#00e5ff] animate-pulse" />
              </div>

              {/* Experience Card */}
              <div className="glass-panel p-8 rounded-3xl border border-white/10 glass-panel-hover relative">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 className="w-4 h-4 text-[#6c63ff]" />
                      <span className="text-xs font-mono uppercase tracking-wider text-[#6c63ff] font-semibold">
                        {exp.company}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-xs text-[#00e5ff] font-mono mt-1">
                      Project Lead / Primary Developer: {exp.project}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-white/10 text-xs font-mono text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-[#00e5ff]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Key Achievements Checklist */}
                <div className="mb-6 space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#00e5ff]" /> Key Internship Contributions
                  </h4>
                  {exp.achievements.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-[#00e5ff] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Skills Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10">
                  <span className="text-[11px] font-mono text-slate-400 mr-2 flex items-center gap-1">
                    <Code2 className="w-3.5 h-3.5 text-[#6c63ff]" /> Technologies:
                  </span>
                  {exp.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-md bg-slate-900/80 border border-white/10 text-xs text-slate-300 font-mono"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
