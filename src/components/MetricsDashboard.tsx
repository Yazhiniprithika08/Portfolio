"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FolderCode, Award, GitBranch, Cpu, Code2, GraduationCap } from "lucide-react";
import { LIVE_STATS } from "@/data/portfolio-data";

const iconMap: Record<string, React.ReactNode> = {
  FolderCode: <FolderCode className="w-6 h-6 text-[#6c63ff]" />,
  Award: <Award className="w-6 h-6 text-[#00e5ff]" />,
  GitBranch: <GitBranch className="w-6 h-6 text-purple-400" />,
  Cpu: <Cpu className="w-6 h-6 text-blue-400" />,
  Code2: <Code2 className="w-6 h-6 text-amber-400" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-emerald-400" />
};

function CountUpNumber({ target, decimals = 0, suffix = "" }: { target: number; decimals?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepTime = duration / steps;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function MetricsDashboard() {
  return (
    <section className="py-16 relative bg-[#050816] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Dashboard Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {LIVE_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-panel p-5 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between text-center group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-2xl bg-slate-900/90 border border-white/10 group-hover:scale-110 transition-transform">
                  {iconMap[stat.icon] || <Code2 className="w-5 h-5 text-white" />}
                </div>
                <span className="text-[9px] font-mono text-[#00e5ff] uppercase tracking-widest bg-cyan-950/60 px-2 py-0.5 rounded-full border border-cyan-500/30">
                  Live
                </span>
              </div>

              <div>
                <div
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1"
                  style={{ color: stat.color }}
                >
                  <CountUpNumber
                    target={stat.value}
                    decimals={stat.decimals || 0}
                    suffix={stat.suffix}
                  />
                </div>
                <p className="text-[11px] text-slate-400 font-medium leading-snug">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
