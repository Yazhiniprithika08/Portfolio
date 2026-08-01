"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Code2,
  Layers,
  AlertCircle,
  TrendingUp,
  Calendar,
  Workflow
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { Project } from "@/data/portfolio-data";

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "challenges">("overview");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050816]/90 backdrop-blur-2xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-5xl bg-[#0b1026] border border-white/15 rounded-3xl shadow-2xl shadow-purple-950/50 overflow-hidden z-10 my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header Bar Image Container */}
          <div className="relative h-64 sm:h-88 w-full overflow-hidden bg-slate-950 shrink-0">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1026] via-[#0b1026]/70 to-transparent" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-950/80 border border-white/20 text-slate-300 hover:text-white hover:bg-slate-900 transition-all z-20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title Overlay */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {project.badge && (
                  <span className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] px-3.5 py-1 rounded-full bg-cyan-950/90 border border-cyan-500/40 inline-block">
                    {project.badge}
                  </span>
                )}
                <span className="text-xs font-mono text-slate-300 px-3 py-1 rounded-full bg-slate-900/90 border border-white/10 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#6c63ff]" /> {project.timeline}
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-sm text-slate-300 font-medium mt-1">
                {project.subtitle}
              </p>
            </div>
          </div>

          {/* Navigation Tabs Header */}
          <div className="px-6 pt-4 border-b border-white/10 flex gap-4 bg-slate-950/40">
            <button
              onClick={() => setActiveTab("overview")}
              className={`pb-3 text-xs sm:text-sm font-semibold font-mono border-b-2 transition-colors ${
                activeTab === "overview"
                  ? "border-[#00e5ff] text-[#00e5ff]"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              Case Study & Solution
            </button>
            <button
              onClick={() => setActiveTab("architecture")}
              className={`pb-3 text-xs sm:text-sm font-semibold font-mono border-b-2 transition-colors ${
                activeTab === "architecture"
                  ? "border-[#00e5ff] text-[#00e5ff]"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              Architecture & Features
            </button>
            <button
              onClick={() => setActiveTab("challenges")}
              className={`pb-3 text-xs sm:text-sm font-semibold font-mono border-b-2 transition-colors ${
                activeTab === "challenges"
                  ? "border-[#00e5ff] text-[#00e5ff]"
                  : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              Engineering Challenges & Roadmap
            </button>
          </div>

          {/* Modal Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-slate-300 text-sm">
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Problem Statement Card */}
                <div className="p-5 rounded-2xl bg-slate-900/80 border border-red-500/20 text-slate-200">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-red-400 mb-2 flex items-center gap-2 font-bold">
                    <AlertCircle className="w-4 h-4" /> Core Problem Statement
                  </h3>
                  <p className="leading-relaxed text-slate-300">
                    {project.problemStatement}
                  </p>
                </div>

                {/* Engineering Solution Card */}
                <div className="p-5 rounded-2xl bg-slate-900/80 border border-emerald-500/20 text-slate-200">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-2 font-bold">
                    <CheckCircle2 className="w-4 h-4" /> Implemented Engineering Solution
                  </h3>
                  <p className="leading-relaxed text-slate-300">
                    {project.solution}
                  </p>
                </div>

                {/* Long Description */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#00e5ff]" /> Architectural Deep Dive
                  </h3>
                  <p className="leading-relaxed text-slate-300">
                    {project.longDescription}
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === "architecture" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Architecture Diagram Visualization */}
                <div className="p-5 rounded-2xl bg-slate-900/90 border border-white/10">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] mb-3 flex items-center gap-2 font-bold">
                    <Workflow className="w-4 h-4" /> End-to-End Execution Flow
                  </h3>
                  <div className="p-4 rounded-xl bg-slate-950 border border-white/5 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
                    {project.architectureWorkflow}
                  </div>
                </div>

                {/* Key Features Grid */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#6c63ff]" /> Key Features & Capabilities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00e5ff] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies Stack */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-purple-400" /> Technologies & Tools Employed
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs font-mono text-[#00e5ff]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "challenges" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Engineering Challenges */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-2 font-bold">
                    <AlertCircle className="w-4 h-4" /> Technical Challenges Overcome
                  </h3>
                  <div className="space-y-3">
                    {project.challenges.map((ch, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/20 text-xs text-slate-300"
                      >
                        <span className="font-mono font-bold text-amber-400 block mb-1">Challenge #{idx + 1}</span>
                        {ch}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Future Roadmap Scope */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] mb-3 flex items-center gap-2 font-bold">
                    <TrendingUp className="w-4 h-4" /> Future Enhancement Scope
                  </h3>
                  <div className="space-y-2">
                    {project.futureScope.map((fs, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-slate-300"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#00e5ff]" />
                        <span>{fs}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs text-white bg-slate-900 border border-white/20 hover:border-[#00e5ff] hover:bg-slate-800 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Source Repository</span>
              </a>

              {project.demoUrl && project.demoUrl !== "#" && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-[#6c63ff] to-[#00e5ff] shadow-lg shadow-[#6c63ff]/30 hover:scale-105 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Production Demo</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
