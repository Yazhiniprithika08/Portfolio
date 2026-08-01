"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { PROJECTS, Project } from "@/data/portfolio-data";
import ProjectCaseStudyModal from "./ProjectCaseStudyModal";

export default function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const filters = ["All", "AI & ML", "Java & Full Stack", "NLP"];

  const filteredProjects = PROJECTS.filter((project) => {
    if (selectedFilter === "All") return true;
    if (selectedFilter === "AI & ML") return project.technologies.some((t) => ["TensorFlow", "CNN", "Gemini API"].includes(t));
    if (selectedFilter === "Java & Full Stack") return project.technologies.some((t) => ["Java", "Spring Boot"].includes(t));
    if (selectedFilter === "NLP") return project.technologies.includes("NLP");
    return true;
  });

  return (
    <section id="projects" className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-[#6c63ff]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#6c63ff] px-3.5 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 inline-block mb-3">
            Case Studies & Portfolio
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="text-gradient-primary">Engineering Case Studies</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Real-world applications showcasing enterprise microservices, neural networks, and agentic AI models. Click any project for full architectural breakdown.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                selectedFilter === filter
                  ? "bg-gradient-to-r from-[#6c63ff] to-[#00e5ff] text-white shadow-lg shadow-[#6c63ff]/30 scale-105"
                  : "bg-slate-900/80 text-slate-400 border border-white/10 hover:border-white/20 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedFilter}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-panel rounded-3xl overflow-hidden border border-white/10 glass-panel-hover flex flex-col group cursor-pointer"
                onClick={() => setActiveModalProject(project)}
              >
                {/* Project Image Container */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-950">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090d21] via-transparent to-transparent opacity-80" />

                  {/* Badge */}
                  {project.badge && (
                    <div className="absolute top-4 left-4">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#00e5ff] px-3 py-1 rounded-full bg-slate-950/80 border border-cyan-500/40 backdrop-blur-md">
                        {project.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#00e5ff] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#6c63ff] font-mono mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-slate-900/90 border border-white/10 text-[10px] font-mono text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 rounded-md bg-slate-900/90 border border-white/10 text-[10px] font-mono text-slate-400">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-xs font-semibold text-[#00e5ff] group-hover:text-white flex items-center gap-1.5 transition-colors">
                        <span>Read Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`GitHub Repo for ${project.title}`}
                        className="p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all flex items-center justify-center"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Case Study Modal */}
        <ProjectCaseStudyModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      </div>
    </section>
  );
}
