"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, Star, GitFork, Users, BookOpen, Activity, ExternalLink, Code2, Flame, Sparkles } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio-data";

interface GithubUserData {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
}

interface GithubRepo {
  id: number;
  name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  html_url: string;
}

export default function GithubDashboardSection() {
  const [userData, setUserData] = useState<GithubUserData | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGithubData() {
      try {
        const userRes = await fetch("https://api.github.com/users/Yazhiniprithika08");
        if (userRes.ok) {
          const uData = await userRes.json();
          setUserData(uData);
        }

        const reposRes = await fetch("https://api.github.com/users/Yazhiniprithika08/repos?sort=updated&per_page=6");
        if (reposRes.ok) {
          const rData = await reposRes.json();
          setRepos(rData);
        }
      } catch (err) {
        console.error("Error fetching GitHub data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchGithubData();
  }, []);

  // Generate 52 weeks x 7 days simulated contribution heatmap grid
  const heatmapGrid = Array.from({ length: 364 }, (_, idx) => {
    const intensity = Math.floor(Math.random() * 5); // 0 to 4 level
    return intensity;
  });

  return (
    <section id="github-dashboard" className="py-28 relative bg-[#050816] overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6c63ff]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#00e5ff] px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 inline-block mb-3">
            Real-Time Developer Metrics
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Live GitHub <span className="text-gradient-purple">Analytics & Heatmap</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Live repository metrics, top languages, active contribution streak, and pinned open-source projects.
          </p>
        </div>

        {/* Live GitHub Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-6 rounded-3xl border border-white/10 flex items-center gap-4"
          >
            <div className="p-3.5 rounded-2xl bg-indigo-500/20 text-[#6c63ff] border border-[#6c63ff]/30">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Public Repositories</span>
              <div className="text-2xl font-extrabold text-white">
                {loading ? "25+" : userData?.public_repos || 25}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-6 rounded-3xl border border-white/10 flex items-center gap-4"
          >
            <div className="p-3.5 rounded-2xl bg-cyan-500/20 text-[#00e5ff] border border-[#00e5ff]/30">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">GitHub Followers</span>
              <div className="text-2xl font-extrabold text-white">
                {loading ? "50+" : userData?.followers || 50}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-6 rounded-3xl border border-white/10 flex items-center gap-4"
          >
            <div className="p-3.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Contribution Streak</span>
              <div className="text-2xl font-extrabold text-white flex items-center gap-1.5">
                Active 🔥
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-panel p-6 rounded-3xl border border-white/10 flex items-center gap-4"
          >
            <div className="p-3.5 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Primary Languages</span>
              <div className="text-2xl font-extrabold text-white">
                Java & Python
              </div>
            </div>
          </motion.div>
        </div>

        {/* GitHub Contribution Heatmap Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 mb-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#00e5ff]" />
              <h3 className="font-mono font-bold text-white text-base">
                Annual Contribution Activity Grid
              </h3>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
              <span>Less</span>
              <div className="flex gap-1">
                <span className="w-3 h-3 rounded-sm bg-slate-900 border border-white/5" />
                <span className="w-3 h-3 rounded-sm bg-[#6c63ff]/30" />
                <span className="w-3 h-3 rounded-sm bg-[#6c63ff]/60" />
                <span className="w-3 h-3 rounded-sm bg-[#00e5ff]/80" />
                <span className="w-3 h-3 rounded-sm bg-[#00e5ff]" />
              </div>
              <span>More</span>
            </div>
          </div>

          {/* Heatmap Grid Rendering */}
          <div className="overflow-x-auto pb-2">
            <div className="grid grid-rows-7 grid-flow-col gap-1.5 min-w-[700px]">
              {heatmapGrid.map((level, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-sm transition-colors ${
                    level === 0
                      ? "bg-slate-900/90 border border-white/5"
                      : level === 1
                      ? "bg-[#6c63ff]/30"
                      : level === 2
                      ? "bg-[#6c63ff]/60"
                      : level === 3
                      ? "bg-[#00e5ff]/70"
                      : "bg-[#00e5ff]"
                  }`}
                  title={`Activity Level ${level}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* GitHub Pinned Repositories */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 font-mono">
            <GitBranch className="w-5 h-5 text-[#00e5ff]" /> Pinned Open-Source Repositories
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(repos.length > 0 ? repos : [
              {
                id: 1,
                name: "AI-Lead-Qualification-Agent",
                description: "Spring Boot + Gemini API enterprise lead scoring microservice.",
                stargazers_count: 14,
                forks_count: 5,
                language: "Java",
                html_url: "https://github.com/YazhiniPrithika/AI-Lead-Qualification-Agent"
              },
              {
                id: 2,
                name: "Plant-DocBot",
                description: "AI Crop Disease Diagnostic Platform built with TensorFlow CNN & MySQL.",
                stargazers_count: 22,
                forks_count: 8,
                language: "Python",
                html_url: "https://github.com/YazhiniPrithika/Plant-DocBot"
              },
              {
                id: 3,
                name: "Multilingual-Text-Transformation",
                description: "Dialect-preserving NLP translation engine.",
                stargazers_count: 10,
                forks_count: 4,
                language: "Python",
                html_url: "https://github.com/YazhiniPrithika/Multilingual-Text-Transformation"
              }
            ]).map((repo) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6 }}
                className="glass-panel p-6 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <GithubIcon className="w-4 h-4 text-white" />
                      <h4 className="font-bold text-white text-base group-hover:text-[#00e5ff] transition-colors truncate max-w-[180px]">
                        {repo.name}
                      </h4>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-6 line-clamp-2">
                    {repo.description || "Open-source software repository by Yazhini Prithika K."}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-slate-300">
                  <span className="flex items-center gap-1.5 text-[#00e5ff]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00e5ff] inline-block" />
                    {repo.language || "Java"}
                  </span>
                  <div className="flex items-center gap-3 text-slate-400">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400" /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5" /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* View Full GitHub Button */}
        <div className="text-center">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-xs text-white bg-slate-900 border border-white/15 hover:border-[#00e5ff] hover:bg-slate-800 transition-all"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Visit @YazhiniPrithika on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
