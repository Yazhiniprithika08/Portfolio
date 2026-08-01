"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CareerJourneySection from "@/components/CareerJourneySection";
import MetricsDashboard from "@/components/MetricsDashboard";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import GithubDashboardSection from "@/components/GithubDashboardSection";
import WhyHireMeSection from "@/components/WhyHireMeSection";
import CertificationsSection from "@/components/CertificationsSection";
import CodingProfilesSection from "@/components/CodingProfilesSection";
import ContactSection from "@/components/ContactSection";
import AiAssistantChatbot from "@/components/AiAssistantChatbot";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Preloader Animation */}
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col bg-[#050816] text-white relative">
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <CareerJourneySection />
          <MetricsDashboard />
          <SkillsSection />
          <ProjectsSection />
          <GithubDashboardSection />
          <WhyHireMeSection />
          <CertificationsSection />
          <CodingProfilesSection />
          <ContactSection />
        </main>
        <AiAssistantChatbot />
        <Footer />
      </div>
    </>
  );
}
