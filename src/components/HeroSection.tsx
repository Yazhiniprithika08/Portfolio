"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Coffee,
  Leaf,
  Code2,
  Database,
  Box,
  GitBranch,
  Cpu,
  Sparkles,
  ArrowRight,
  Download,
  CheckCircle2,
  Mail,
  Sun,
  Moon,
  Sunset
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PERSONAL_INFO, FLOATING_TECH_STACK } from "@/data/portfolio-data";

const iconMap: Record<string, React.ReactNode> = {
  Coffee: <Coffee className="w-4 h-4" />,
  Leaf: <Leaf className="w-4 h-4" />,
  Code2: <Code2 className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  Box: <Box className="w-4 h-4" />,
  GitBranch: <GitBranch className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />
};

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [greeting, setGreeting] = useState("Hello");
  const [greetingIcon, setGreetingIcon] = useState<React.ReactNode>(<Sun className="w-4 h-4 text-amber-400" />);

  // Local Time Greeting Calculation
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      setGreeting("Good Morning");
      setGreetingIcon(<Sun className="w-4 h-4 text-amber-400" />);
    } else if (hour >= 12 && hour < 18) {
      setGreeting("Good Afternoon");
      setGreetingIcon(<Sunset className="w-4 h-4 text-orange-400" />);
    } else {
      setGreeting("Good Evening");
      setGreetingIcon(<Moon className="w-4 h-4 text-indigo-400" />);
    }
  }, []);

  // Role Ticker Loop
  useEffect(() => {
    const roleInterval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
    }, 2800);
    return () => clearInterval(roleInterval);
  }, []);

  // Mouse Spotlight Movement
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-between overflow-hidden bg-[#050816]"
    >
      {/* Aurora Ambient Background */}
      <div className="aurora-bg">
        <div className="aurora-blob-1" />
        <div className="aurora-blob-2" />
        <div className="aurora-blob-3" />
      </div>

      {/* Mouse Spotlight Layer */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 229, 255, 0.09), transparent 80%)`
        }}
      />

      {/* Animated Grid Layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d0d_1px,transparent_1px),linear-gradient(to_bottom,#1f293d0d_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          
          {/* Left Column: Headline & Intro */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Availability & Recruiter Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-xs text-cyan-300 backdrop-blur-md mb-6 shadow-lg shadow-cyan-950/40">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e5ff] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00e5ff]" />
              </span>
              <span className="font-mono font-medium tracking-wide">Available for Full Stack & AI Opportunities</span>
            </div>

            {/* Time-Based Greeting & Name */}
            <p className="text-sm sm:text-base font-mono text-slate-400 mb-2 flex items-center gap-2">
              {greetingIcon}
              <span>{greeting}, I&apos;m</span>
            </p>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white mb-4 leading-[1.1]">
              <span className="text-gradient-primary inline-block">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            {/* Animated Typing Role Ticker */}
            <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start mb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={roleIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="text-xl sm:text-2xl font-extrabold flex items-center gap-2 text-[#00e5ff]"
                >
                  <Sparkles className="w-5 h-5 text-[#6c63ff] animate-pulse" />
                  <span>{PERSONAL_INFO.roles[roleIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bio Paragraph */}
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mb-8 leading-relaxed font-normal">
              {PERSONAL_INFO.objective}
            </p>

            {/* Floating Tech Stack Badges */}
            <div className="mb-8 w-full">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3 block">
                Primary Engineering Stack
              </span>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                {FLOATING_TECH_STACK.map((tech, idx) => (
                  <motion.div
                    key={tech.name}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3 + idx * 0.5, repeat: Infinity, ease: "easeInOut" }}
                    whileHover={{ scale: 1.1, y: -4 }}
                    className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs font-medium text-slate-300 backdrop-blur-md shadow-md cursor-default"
                    style={{ borderColor: `${tech.color}40` }}
                  >
                    <span style={{ color: tech.color }}>
                      {iconMap[tech.icon] || <Code2 className="w-4 h-4" />}
                    </span>
                    <span>{tech.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
              <a
                href="#projects"
                className="group relative px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#6c63ff] via-indigo-600 to-[#00e5ff] shadow-xl shadow-[#6c63ff]/30 hover:shadow-[#00e5ff]/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm text-slate-200 bg-slate-900/90 border border-white/15 hover:border-[#00e5ff]/50 hover:bg-slate-800 hover:text-white backdrop-blur-md transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-[#00e5ff]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-full font-bold text-xs sm:text-sm text-slate-200 bg-slate-900/90 border border-white/15 hover:border-purple-500/50 hover:bg-slate-800 hover:text-white backdrop-blur-md transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-purple-400" />
                <span>Hire Me</span>
              </a>

              {/* Social Icons */}
              <div className="flex items-center gap-2 ml-0 lg:ml-2">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-full bg-slate-900/90 border border-white/10 text-slate-400 hover:text-white hover:border-white/30 hover:bg-slate-800 transition-all flex items-center justify-center"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-full bg-slate-900/90 border border-white/10 text-slate-400 hover:text-[#00e5ff] hover:border-[#00e5ff]/40 hover:bg-slate-800 transition-all flex items-center justify-center"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3D Floating Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 lg:w-96 lg:h-96">
              
              {/* Outer Glowing Radial Aura */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#6c63ff] via-[#00e5ff] to-purple-600 blur-3xl opacity-40 animate-pulse" />

              {/* Glowing animated border ring */}
              <div className="w-full h-full rounded-full p-[4px] bg-gradient-to-tr from-[#6c63ff] via-[#00e5ff] to-purple-500 shadow-2xl shadow-[#6c63ff]/40 relative z-10">
                <div className="w-full h-full rounded-full bg-[#050816] overflow-hidden p-2 relative">
                  <Image
                    src="/images/avatar.jpg"
                    alt={PERSONAL_INFO.name}
                    fill
                    sizes="(max-width: 768px) 288px, 384px"
                    className="object-cover rounded-full hover:scale-105 transition-transform duration-500"
                    priority
                  />
                </div>
              </div>

              {/* Floating Stat Badge 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 sm:-left-8 z-20 glass-panel px-4 py-2.5 rounded-2xl border border-white/15 shadow-xl flex items-center gap-3"
              >
                <div className="p-2 rounded-xl bg-indigo-500/20 text-[#6c63ff]">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Academic CGPA</p>
                  <p className="text-sm font-bold text-white">8.15 / 10.0</p>
                </div>
              </motion.div>

              {/* Floating Stat Badge 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -right-4 sm:-right-6 z-20 glass-panel px-4 py-2.5 rounded-2xl border border-white/15 shadow-xl flex items-center gap-3"
              >
                <div className="p-2 rounded-xl bg-cyan-500/20 text-[#00e5ff]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">AI Internship</p>
                  <p className="text-sm font-bold text-white">Infosys Springboard</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="relative z-20 pt-10 flex justify-center">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-slate-400 hover:text-[#00e5ff] transition-colors group"
        >
          <span className="text-[10px] font-mono uppercase tracking-widest">Scroll Down</span>
          <div className="p-2 rounded-full bg-slate-900 border border-white/10 group-hover:border-[#00e5ff]/50 animate-bounce">
            <Sparkles className="w-3.5 h-3.5 text-[#00e5ff]" />
          </div>
        </a>
      </div>
    </section>
  );
}
