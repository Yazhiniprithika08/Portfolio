"use client";

import { motion } from "framer-motion";
import { User, Zap, Target, Sparkles, Compass, Rocket } from "lucide-react";
import { STORYTELLING_CARDS } from "@/data/portfolio-data";

const storyIcons: Record<string, React.ReactNode> = {
  User: <User className="w-6 h-6 text-[#6c63ff]" />,
  Zap: <Zap className="w-6 h-6 text-[#00e5ff]" />,
  Target: <Target className="w-6 h-6 text-purple-400" />,
  Sparkles: <Sparkles className="w-6 h-6 text-amber-400" />,
  Compass: <Compass className="w-6 h-6 text-emerald-400" />
};

const EXTRA_STORY_CARDS = [
  ...STORYTELLING_CARDS,
  {
    id: "future-goals",
    title: "Future Goals",
    subtitle: "Engineering High-Impact Software",
    content:
      "Aspirations to contribute as a core Full Stack / AI Software Engineer, crafting fault-tolerant systems, agentic AI pipelines, and distributed applications that empower businesses globally.",
    icon: "Compass",
    gradient: "from-blue-500 to-indigo-600"
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-28 relative bg-[#050816] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#6c63ff]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-[#00e5ff] px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 inline-block mb-3">
            Architectural Narrative
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineering Storytelling & <span className="text-gradient-primary">Vision</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Bridging technical depth in Java, AI/ML, and Full Stack Engineering with business logic and human-centered design.
          </p>
        </div>

        {/* 5-Card Storytelling Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXTRA_STORY_CARDS.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-panel p-8 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Accent Gradient Bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.gradient}`} />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-white/10 group-hover:scale-110 transition-transform">
                    {storyIcons[card.icon] || <Rocket className="w-6 h-6 text-[#00e5ff]" />}
                  </div>
                  <span className="text-[10px] font-mono uppercase text-[#00e5ff] bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-500/30">
                    Chapter 0{idx + 1}
                  </span>
                </div>

                <span className="text-xs font-mono text-slate-400 block mb-1">
                  {card.subtitle}
                </span>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#00e5ff] transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {card.content}
                </p>
              </div>

              <div className="pt-6 mt-8 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Verification State</span>
                <span className="text-[#00e5ff] font-bold">Active Focus</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
