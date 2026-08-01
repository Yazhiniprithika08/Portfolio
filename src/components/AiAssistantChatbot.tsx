"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles, User, RefreshCw, Briefcase, Award, Code2, ArrowRight } from "lucide-react";
import { CHATBOT_KNOWLEDGE, PERSONAL_INFO } from "@/data/portfolio-data";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  recommendationUrl?: string;
  recommendationText?: string;
}

export default function AiAssistantChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "bot",
      text: "Hello! I am Yazhini's AI Assistant. Ask me anything about her Java Full Stack expertise, Infosys AI Internship, projects, CGPA, or how to contact her!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    // AI Response logic with intelligent recruiter answers & project recommendations
    setTimeout(() => {
      let botResponse = CHATBOT_KNOWLEDGE.default;
      let recUrl: string | undefined;
      let recText: string | undefined;
      const lower = query.toLowerCase();

      if (lower.includes("who") || lower.includes("about") || lower.includes("background")) {
        botResponse = CHATBOT_KNOWLEDGE.who;
      } else if (lower.includes("skill") || lower.includes("tech") || lower.includes("stack") || lower.includes("java") || lower.includes("spring")) {
        botResponse = CHATBOT_KNOWLEDGE.skills;
        recUrl = "#skills";
        recText = "Explore Technical Skills Section";
      } else if (lower.includes("project") || lower.includes("plant") || lower.includes("lead") || lower.includes("nlp")) {
        botResponse = CHATBOT_KNOWLEDGE.projects;
        recUrl = "#projects";
        recText = "View Architectural Case Studies";
      } else if (lower.includes("intern") || lower.includes("infosys") || lower.includes("experience")) {
        botResponse = CHATBOT_KNOWLEDGE.internship;
        recUrl = "#career-journey";
        recText = "View Career Journey Roadmap";
      } else if (lower.includes("edu") || lower.includes("college") || lower.includes("degree") || lower.includes("cgpa")) {
        botResponse = CHATBOT_KNOWLEDGE.education;
      } else if (lower.includes("certif") || lower.includes("nptel")) {
        botResponse = CHATBOT_KNOWLEDGE.certifications;
        recUrl = "#certifications";
        recText = "View Certifications";
      } else if (lower.includes("contact") || lower.includes("email") || lower.includes("hire")) {
        botResponse = CHATBOT_KNOWLEDGE.contact;
        recUrl = "#contact";
        recText = "Go to Contact Form";
      } else if (lower.includes("why hire") || lower.includes("recruiter") || lower.includes("value")) {
        botResponse = "Yazhini combines strong Java 17 / Spring Boot backend fundamentals with practical AI model deployment (Infosys Springboard intern) and an 8.15 CGPA in Computer Science & Business Systems. She is quick to adapt, builds clean code, and is ready for full-time / internship opportunities!";
        recUrl = "#why-hire-me";
        recText = "View Why Hire Me Cards";
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: botResponse,
        recommendationUrl: recUrl,
        recommendationText: recText
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  const quickPrompts = [
    { label: "Who is Yazhini?", query: "Who is Yazhini Prithika?" },
    { label: "Tech Stack", query: "What are her core tech skills?" },
    { label: "AI Projects", query: "Tell me about her AI projects" },
    { label: "Infosys Internship", query: "Infosys Internship details" },
    { label: "Why Hire Her?", query: "Why hire Yazhini as a recruiter?" },
    { label: "Contact Info", query: "How to contact Yazhini?" }
  ];

  return (
    <>
      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative group p-4 rounded-full bg-gradient-to-tr from-[#6c63ff] via-[#8b5cf6] to-[#00e5ff] text-white shadow-2xl shadow-[#6c63ff]/50 flex items-center justify-center cursor-pointer"
          aria-label="Ask Yazhini AI Chatbot"
        >
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e5ff] opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#00e5ff]" />
          </span>
          {isOpen ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
        </motion.button>
      </div>

      {/* Chat Window Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-96 bg-[#0b1026] border border-white/15 rounded-3xl shadow-2xl shadow-purple-950/60 overflow-hidden flex flex-col h-[540px]"
          >
            {/* Chatbot Header */}
            <div className="p-4 bg-gradient-to-r from-slate-900 via-[#0b1026] to-purple-950/60 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#6c63ff] to-[#00e5ff] p-[2px]">
                  <div className="w-full h-full bg-[#050816] rounded-[10px] flex items-center justify-center text-[#00e5ff]">
                    <Bot className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm flex items-center gap-1.5 font-mono">
                    Ask Yazhini AI
                    <Sparkles className="w-3.5 h-3.5 text-[#00e5ff]" />
                  </h3>
                  <p className="text-[10px] text-slate-400 font-mono">Recruiter & Technical Q&A Assistant</p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] p-3.5 rounded-2xl leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-[#6c63ff] to-indigo-600 text-white rounded-br-none shadow-md"
                        : "bg-slate-900/90 border border-white/10 text-slate-200 rounded-bl-none shadow-md"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Recommendation Button Link */}
                  {msg.recommendationUrl && (
                    <a
                      href={msg.recommendationUrl}
                      onClick={() => setIsOpen(false)}
                      className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] font-mono text-[#00e5ff] hover:underline bg-cyan-950/40 border border-cyan-500/30 px-2.5 py-1 rounded-lg"
                    >
                      <span>{msg.recommendationText}</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-white/10 text-slate-400 p-3 rounded-2xl rounded-bl-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6c63ff] animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 py-2 border-t border-white/5 bg-slate-950/60 overflow-x-auto flex items-center gap-1.5">
              {quickPrompts.map((qp) => (
                <button
                  key={qp.label}
                  onClick={() => handleSend(qp.query)}
                  className="px-2.5 py-1 rounded-full bg-slate-900 border border-white/10 text-[10px] text-slate-300 whitespace-nowrap hover:text-white hover:border-[#00e5ff] transition-colors cursor-pointer"
                >
                  {qp.label}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-white/10 bg-slate-950 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about skills, projects, CGPA..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#00e5ff]"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-[#6c63ff] text-white hover:bg-indigo-600 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
