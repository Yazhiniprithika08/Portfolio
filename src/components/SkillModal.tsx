"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, CheckCircle2, FolderCode, BookOpen, Layers } from "lucide-react";
import { SkillDetail } from "@/data/portfolio-data";

interface SkillModalProps {
  skill: SkillDetail | null;
  onClose: () => void;
}

export default function SkillModal({ skill, onClose }: SkillModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (skill) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [skill, onClose]);

  if (!skill) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050816]/85 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-lg bg-[#0b1026] border border-white/15 rounded-3xl shadow-2xl shadow-purple-950/50 p-6 sm:p-8 z-10 my-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900 border border-white/10 text-slate-300 hover:text-white transition-colors"
            aria-label="Close skill modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Skill Title & Level */}
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3.5 rounded-2xl bg-indigo-500/20 border border-[#6c63ff]/30 text-[#00e5ff]">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] px-2.5 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/30">
                {skill.confidence} Level ({skill.level}%)
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight mt-1">
                {skill.name}
              </h3>
            </div>
          </div>

          <div className="space-y-6 text-xs text-slate-300">
            {/* Overview */}
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#6c63ff]" /> Technology Overview
              </h4>
              <p className="text-sm leading-relaxed text-slate-200">
                {skill.description}
              </p>
            </div>

            {/* Learning Journey */}
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#00e5ff]" /> Learning Journey & Impact
              </h4>
              <p className="text-slate-300 leading-relaxed">
                {skill.learningJourney}
              </p>
            </div>

            {/* Projects Used In */}
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                <FolderCode className="w-3.5 h-3.5 text-purple-400" /> Utilized In Projects
              </h4>
              <div className="flex flex-wrap gap-2">
                {skill.projectsUsedIn.map((proj) => (
                  <span
                    key={proj}
                    className="px-3 py-1 rounded-xl bg-slate-900 border border-white/10 text-xs font-medium text-slate-200"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>

            {/* Related Ecosystem Tech */}
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-emerald-400" /> Related Ecosystem Tech
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {skill.relatedTech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-[11px] font-mono text-[#00e5ff]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Proficiency Meter */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-1.5">
                <span>Mastery Rating</span>
                <span className="text-[#00e5ff] font-bold">{skill.level} / 100</span>
              </div>
              <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden p-0.5 border border-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#6c63ff] to-[#00e5ff]"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
