"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layout,
  Palette,
  Code,
  Coffee,
  Zap,
  Terminal,
  Database,
  Server,
  Cpu,
  Eye,
  MessageSquare,
  Sparkles,
  GitBranch,
  Box,
  Sliders,
  ArrowUpRight
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { SKILL_CATEGORIES, SkillDetail } from "@/data/portfolio-data";
import SkillModal from "./SkillModal";

const skillIconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-5 h-5 text-sky-400" />,
  Palette: <Palette className="w-5 h-5 text-indigo-400" />,
  Code: <Code className="w-5 h-5 text-yellow-400" />,
  Coffee: <Coffee className="w-5 h-5 text-orange-400" />,
  Zap: <Zap className="w-5 h-5 text-emerald-400" />,
  Terminal: <Terminal className="w-5 h-5 text-blue-400" />,
  Database: <Database className="w-5 h-5 text-[#47A248]" />,
  Server: <Server className="w-5 h-5 text-cyan-400" />,
  Cpu: <Cpu className="w-5 h-5 text-amber-500" />,
  Eye: <Eye className="w-5 h-5 text-[#00e5ff]" />,
  MessageSquare: <MessageSquare className="w-5 h-5 text-purple-400" />,
  Sparkles: <Sparkles className="w-5 h-5 text-amber-300" />,
  GitBranch: <GitBranch className="w-5 h-5 text-red-400" />,
  Github: <GithubIcon className="w-5 h-5 text-white" />,
  Box: <Box className="w-5 h-5 text-blue-500" />,
  Sliders: <Sliders className="w-5 h-5 text-indigo-300" />
};

export default function SkillsSection() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<SkillDetail | null>(null);

  return (
    <section id="skills" className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Ambient orb */}
      <div className="absolute top-1/3 left-0 w-[450px] h-[450px] bg-[#6c63ff]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#6c63ff] px-3.5 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 inline-block mb-3">
            Technical Proficiency
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Interactive <span className="text-gradient-primary">Skill & Technology Cards</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Click on any technology card to explore deep project integrations, confidence metrics, and ecosystem details.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={cat.category}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? "bg-gradient-to-r from-[#6c63ff] to-[#00e5ff] text-white shadow-lg shadow-[#6c63ff]/30 scale-105"
                    : "bg-slate-900/80 text-slate-400 border border-white/10 hover:border-white/20 hover:text-white"
                }`}
              >
                <span>{cat.category}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {cat.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Floating Skill Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategoryIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {SKILL_CATEGORIES[activeCategoryIndex].skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                onClick={() => setSelectedSkill(skill)}
                className="glass-panel p-6 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between group cursor-pointer relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-slate-900/90 border border-white/10 group-hover:border-[#00e5ff]/50 transition-colors">
                        {skillIconMap[skill.icon] || <Sparkles className="w-5 h-5 text-[#00e5ff]" />}
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base group-hover:text-[#00e5ff] transition-colors">
                          {skill.name}
                        </h3>
                        <span className="text-[10px] font-mono text-slate-400">
                          {skill.confidence} Level
                        </span>
                      </div>
                    </div>

                    <div className="p-2 rounded-xl bg-slate-900/80 text-slate-400 group-hover:text-[#00e5ff] group-hover:bg-slate-800 transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-6 font-normal">
                    {skill.description}
                  </p>
                </div>

                {/* Meter Indicator */}
                <div className="w-full pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Mastery Level</span>
                  <span className="text-[#00e5ff] font-bold">{skill.level}%</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Skill Detail Modal */}
        <SkillModal
          skill={selectedSkill}
          onClose={() => setSelectedSkill(null)}
        />
      </div>
    </section>
  );
}
