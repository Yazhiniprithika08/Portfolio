"use client";

import { motion } from "framer-motion";
import { GraduationCap, Coffee, Cpu, Briefcase, Layers, Award, Sparkles, CheckCircle2 } from "lucide-react";
import { CAREER_ROADMAP } from "@/data/portfolio-data";

const timelineIcons: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-5 h-5 text-[#6c63ff]" />,
  Coffee: <Coffee className="w-5 h-5 text-orange-400" />,
  Cpu: <Cpu className="w-5 h-5 text-[#00e5ff]" />,
  Briefcase: <Briefcase className="w-5 h-5 text-purple-400" />,
  Layers: <Layers className="w-5 h-5 text-emerald-400" />,
  Award: <Award className="w-5 h-5 text-amber-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-cyan-300" />
};

export default function CareerJourneySection() {
  return (
    <section id="career-journey" className="py-28 relative bg-[#050816] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-[#6c63ff] px-3.5 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 inline-block mb-3">
            Milestone Timeline
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Career Journey & <span className="text-gradient-purple">Engineering Roadmap</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            A chronological timeline of academic achievements, enterprise internships, and software engineering progression.
          </p>
        </div>

        {/* Vertical Animated Roadmap Container */}
        <div className="relative">
          
          {/* Vertical Central Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#6c63ff] via-[#00e5ff] to-purple-600 sm:-translate-x-1/2 opacity-30" />

          <div className="space-y-12">
            {CAREER_ROADMAP.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  
                  {/* Central Node Indicator */}
                  <div className="absolute left-4 sm:left-1/2 top-0 -translate-x-1/2 w-9 h-9 rounded-full bg-[#050816] border-2 border-[#00e5ff] flex items-center justify-center z-20 shadow-lg shadow-[#00e5ff]/50">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00e5ff] animate-ping" />
                  </div>

                  {/* Content Box */}
                  <div className={`w-full sm:w-[calc(50%-2.5rem)] pl-12 sm:pl-0 ${isEven ? "sm:pr-0" : "sm:pl-0"}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -4 }}
                      className="glass-panel p-6 sm:p-7 rounded-3xl border border-white/10 glass-panel-hover"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10">
                            {timelineIcons[item.icon] || <CheckCircle2 className="w-5 h-5 text-[#00e5ff]" />}
                          </div>
                          <div>
                            <span className="text-xs font-mono font-bold text-[#00e5ff] block">
                              {item.year}
                            </span>
                            <h3 className="text-lg font-bold text-white leading-snug">
                              {item.title}
                            </h3>
                          </div>
                        </div>

                        <span
                          className={`text-[10px] font-mono px-2.5 py-1 rounded-full border ${
                            item.status === "Completed"
                              ? "bg-emerald-950/60 border-emerald-500/40 text-emerald-400"
                              : item.status === "In Progress"
                              ? "bg-amber-950/60 border-amber-500/40 text-amber-400"
                              : "bg-cyan-950/60 border-cyan-500/40 text-cyan-300"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <p className="text-xs font-mono text-slate-400 mb-2">
                        {item.institution}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
