"use client";

import { motion } from "framer-motion";
import { Code2, Award, ExternalLink, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { CODING_PROFILES } from "@/data/portfolio-data";

const profileIconMap: Record<string, React.ReactNode> = {
  Github: <GithubIcon className="w-7 h-7 text-white" />,
  Linkedin: <LinkedinIcon className="w-7 h-7 text-[#0A66C2]" />,
  Code2: <Code2 className="w-7 h-7 text-[#FFA116]" />,
  Award: <Award className="w-7 h-7 text-[#2EC4B6]" />
};

export default function CodingProfilesSection() {
  return (
    <section id="profiles" className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#6c63ff]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#6c63ff] px-3.5 py-1 rounded-full bg-purple-950/40 border border-purple-500/30 inline-block mb-3">
            Competitive Programming & Socials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Developer <span className="text-gradient-primary">Profiles & Coding Platforms</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Active repositories, continuous problem solving, and professional network presence.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CODING_PROFILES.map((profile, index) => (
            <motion.a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-panel p-6 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Corner accent glow */}
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-bl-full pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: profile.color }}
              />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="p-3 rounded-2xl bg-slate-900/90 border border-white/10 group-hover:scale-110 transition-transform"
                    style={{ borderColor: `${profile.color}40` }}
                  >
                    {profileIconMap[profile.icon] || <Sparkles className="w-7 h-7 text-white" />}
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#00e5ff] transition-colors">
                  {profile.name}
                </h3>
                <p className="text-xs font-mono text-[#00e5ff] mb-4">
                  {profile.handle}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <span className="text-xs font-medium text-slate-300 block">
                  {profile.stats}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
