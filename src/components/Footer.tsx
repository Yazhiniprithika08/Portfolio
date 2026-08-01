"use client";

import { ChevronUp, Code2, Award } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio-data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#03050e] border-t border-white/10 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              {PERSONAL_INFO.name}
              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-950 border border-purple-500/30 text-[#00e5ff] font-mono">
                Portfolio
              </span>
            </span>
            <p className="text-xs text-slate-400 mt-1">
              Java Full Stack Developer • AI & Machine Learning Enthusiast
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all flex items-center justify-center"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-900 border border-white/10 text-slate-400 hover:text-[#00e5ff] hover:border-[#00e5ff]/40 transition-all flex items-center justify-center"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-900 border border-white/10 text-slate-400 hover:text-[#FFA116] hover:border-[#FFA116]/40 transition-all flex items-center justify-center"
              aria-label="LeetCode"
            >
              <Code2 className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.socials.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-900 border border-white/10 text-slate-400 hover:text-[#2EC4B6] hover:border-[#2EC4B6]/40 transition-all flex items-center justify-center"
              aria-label="HackerRank"
            >
              <Award className="w-4 h-4" />
            </a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:border-[#00e5ff] hover:bg-slate-800 transition-all flex items-center gap-2 text-xs font-mono"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <ChevronUp className="w-4 h-4 text-[#00e5ff]" />
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-mono gap-4">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with Next.js 16, Tailwind CSS v4 & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
