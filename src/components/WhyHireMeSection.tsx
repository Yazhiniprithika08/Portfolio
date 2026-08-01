"use client";

import { motion } from "framer-motion";
import {
  Coffee,
  Cpu,
  Layers,
  Zap,
  Database,
  GraduationCap,
  CheckCircle2,
  Brain,
  MessageSquare,
  Users,
  Sparkles
} from "lucide-react";

const RECRUITER_ASSETS = [
  {
    title: "Problem Solving & DSA",
    description: "200+ LeetCode & HackerRank challenges solved, demonstrating algorithmic efficiency, time/space complexity optimization, and dynamic programming skills.",
    icon: <Brain className="w-6 h-6 text-[#00e5ff]" />,
    tag: "Core Engineering"
  },
  {
    title: "Java Full Stack Development",
    description: "End-to-end web application architecture combining Java 17+, Object-Oriented Programming, RESTful APIs, modern frontend, and database schema design.",
    icon: <Coffee className="w-6 h-6 text-[#6c63ff]" />,
    tag: "Enterprise Stack"
  },
  {
    title: "Spring Boot & Microservices",
    description: "Building scalable backend services, dependency injection, Spring Security authentication, MongoDB/MySQL ORM, and resilient API contracts.",
    icon: <Layers className="w-6 h-6 text-purple-400" />,
    tag: "Backend Architecture"
  },
  {
    title: "Artificial Intelligence & ML",
    description: "Infosys Springboard AI Intern with hands-on experience training Computer Vision CNNs (TensorFlow), NLP dialect transformation, and Gemini API integration.",
    icon: <Cpu className="w-6 h-6 text-amber-400" />,
    tag: "AI Innovation"
  },
  {
    title: "Quick Learner & Adaptable",
    description: "Rapidly masters new frameworks, cloud tools, and industry standards, transitioning seamlessly from academic theory to enterprise software development.",
    icon: <Zap className="w-6 h-6 text-emerald-400" />,
    tag: "Agile Mindset"
  },
  {
    title: "Communication & Leadership",
    description: "Strong technical presentation skills, clear documentation, business alignment in Computer Science & Business Systems degree (CSBS).",
    icon: <MessageSquare className="w-6 h-6 text-cyan-300" />,
    tag: "Soft Skills"
  },
  {
    title: "Teamwork & Collaboration",
    description: "Experienced in Git/GitHub team workflows, code reviews, agile sprints, capstone project leadership, and peer mentoring.",
    icon: <Users className="w-6 h-6 text-indigo-400" />,
    tag: "Team Synergy"
  },
  {
    title: "Continuous Learning",
    description: "Constantly expanding knowledge into Docker containerization, Kubernetes orchestration, System Design, and Agentic AI workflows.",
    icon: <Sparkles className="w-6 h-6 text-pink-400" />,
    tag: "Future Scope"
  }
];

export default function WhyHireMeSection() {
  return (
    <section id="why-hire-me" className="py-28 relative bg-[#050816] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-gradient-to-tr from-[#6c63ff]/15 to-[#00e5ff]/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-[#00e5ff] px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 inline-block mb-3">
            Value Proposition for Recruiters
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Why Hire <span className="text-gradient-primary">Yazhini Prithika K?</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            8 core competencies that make Yazhini an immediate high-impact addition to your software engineering team.
          </p>
        </div>

        {/* 4x2 Recruiter Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RECRUITER_ASSETS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-panel p-7 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-slate-900/90 border border-white/10 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-mono uppercase text-[#00e5ff] bg-cyan-950/60 px-2.5 py-1 rounded-full border border-cyan-500/30">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#00e5ff] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00e5ff]" />
                <span>Verified Engineering Skill</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
