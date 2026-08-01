"use client";

import { motion } from "framer-motion";
import { Coffee, FileCode2, Cloud, Layers, Server, Award, CheckCircle } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio-data";

const certIconMap: Record<string, React.ReactNode> = {
  Coffee: <Coffee className="w-6 h-6 text-[#6C63FF]" />,
  FileCode2: <FileCode2 className="w-6 h-6 text-[#00E5FF]" />,
  Cloud: <Cloud className="w-6 h-6 text-[#8B5CF6]" />,
  Layers: <Layers className="w-6 h-6 text-[#3B82F6]" />,
  Server: <Server className="w-6 h-6 text-[#10B981]" />
};

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-10 w-[350px] h-[350px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#00e5ff] px-3.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 inline-block mb-3">
            Verified Knowledge
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional <span className="text-gradient-purple">Certifications & NPTEL Credentials</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Industry-recognized credentials validating computer science core concepts, Java full stack engineering, and cloud platforms.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-panel p-6 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="p-3 rounded-2xl bg-slate-900/90 border border-white/10 group-hover:scale-110 transition-transform"
                    style={{ borderColor: `${cert.color}40` }}
                  >
                    {certIconMap[cert.icon] || <Award className="w-6 h-6 text-white" />}
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded-full border border-white/10">
                    {cert.date}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#00e5ff] transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs text-slate-400 font-medium mb-6">
                  {cert.issuer}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-[#00e5ff]">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" /> Credential Verified
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest">
                  Active
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
