"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Sparkles, CheckCircle2 } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const steps = [
  { text: "Initializing Portfolio System...", delay: 500 },
  { text: "Loading Experience & Architecture...", delay: 600 },
  { text: "Connecting GitHub Live API...", delay: 600 },
  { text: "Preparing Case Studies & Projects...", delay: 600 },
  { text: "Welcome Yazhini Prithika K.", delay: 800 }
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Step progression sequence
    const stepInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        clearInterval(stepInterval);
        return prev;
      });
    }, 550);

    // Progress bar smooth fill
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) {
          return prev + 2;
        }
        clearInterval(progressInterval);
        return 100;
      });
    }, 50);

    // Complete loading after ~3 seconds
    const timeout = setTimeout(() => {
      onComplete();
    }, 3200);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#03050e] text-white overflow-hidden"
    >
      {/* Background glowing ambient radial orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#6c63ff]/25 via-[#00e5ff]/20 to-purple-600/15 rounded-full blur-[150px] pointer-events-none" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d0d_1px,transparent_1px),linear-gradient(to_bottom,#1f293d0d_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none opacity-40" />

      <div className="relative z-10 flex flex-col items-center max-w-md w-full px-6 text-center">
        {/* Animated Brand Logo Badge */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#6c63ff] via-[#8b5cf6] to-[#00e5ff] p-[2px] shadow-2xl shadow-[#6c63ff]/50 mb-8 relative"
        >
          <div className="w-full h-full bg-[#050816] rounded-[22px] flex items-center justify-center font-black text-white text-2xl tracking-wider">
            YP
          </div>
          <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e5ff] opacity-75" />
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#00e5ff]" />
          </span>
        </motion.div>

        {/* Header Title */}
        <h2 className="text-xl font-bold tracking-tight text-white mb-2 font-mono">
          Yazhini Prithika K
        </h2>
        <p className="text-xs text-slate-400 font-mono mb-8 uppercase tracking-widest">
          Software Developer • Java Full Stack • AI Enthusiast
        </p>

        {/* Step Messages Ticker */}
        <div className="h-10 flex items-center justify-center mb-6 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStepIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2.5 font-mono text-xs text-slate-300 bg-slate-900/90 border border-white/10 px-4 py-2 rounded-xl shadow-lg"
            >
              {currentStepIndex === steps.length - 1 ? (
                <CheckCircle2 className="w-4 h-4 text-[#00e5ff]" />
              ) : (
                <Terminal className="w-4 h-4 text-[#6c63ff] animate-pulse" />
              )}
              <span className="truncate">{steps[currentStepIndex].text}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full bg-slate-900/90 h-2.5 rounded-full overflow-hidden p-0.5 border border-white/10 mb-3 shadow-inner relative">
          <motion.div
            className="h-full bg-gradient-to-r from-[#6c63ff] via-purple-500 to-[#00e5ff] rounded-full relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-3 bg-white rounded-full blur-[1px]" />
          </motion.div>
        </div>

        {/* Percentage Indicator */}
        <div className="flex justify-between w-full text-[11px] font-mono text-slate-400 px-1">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#00e5ff]" />
            SYSTEM INITIALIZING
          </span>
          <span className="text-[#00e5ff] font-bold">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
