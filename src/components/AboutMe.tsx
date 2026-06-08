import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Brain, Code, Cpu, ShieldAlert, BookOpen } from "lucide-react";

export default function AboutMe() {
  const [activeTab, setActiveTab] = useState<"narrative" | "interests">("narrative");

  return (
    <section id="about" className="space-y-8 scroll-mt-24 no-print">
      {/* Title Segment */}
      <div className="flex flex-col items-center text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-mono font-bold tracking-widest text-indigo-500 uppercase flex items-center gap-1.5">
          <Brain className="w-3.5 h-3.5" />
          <span>About Me</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
          The Story Behind the Technology
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
          Discover my goals, academic foundation in Computer Science & Business Systems, and my drive to build secure, smart solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
        
        {/* Left Part: Deep-Dive Narrative */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
          {/* Subtle watermarks */}
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />
          
          <div className="space-y-6">
            {/* Tabs selector */}
            <div className="flex border-b border-slate-100 dark:border-slate-800 pb-2">
              <button
                onClick={() => setActiveTab("narrative")}
                className={`text-xs font-sans font-extrabold pb-2 px-3 relative cursor-pointer outline-none ${
                  activeTab === "narrative" 
                    ? "text-indigo-600 dark:text-indigo-400" 
                    : "text-slate-400"
                }`}
              >
                Personal Profile
                {activeTab === "narrative" && (
                  <motion.div 
                    layoutId="activeAboutTab" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" 
                  />
                )}
              </button>
              <button
                onClick={() => setActiveTab("interests")}
                className={`text-xs font-sans font-extrabold pb-2 px-3 relative cursor-pointer outline-none ${
                  activeTab === "interests" 
                    ? "text-indigo-600 dark:text-indigo-400" 
                    : "text-slate-400"
                }`}
              >
                Focus Areas
                {activeTab === "interests" && (
                  <motion.div 
                    layoutId="activeAboutTab" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500" 
                  />
                )}
              </button>
            </div>

            {/* Animation Tab Area */}
            <AnimatePresence mode="wait">
              {activeTab === "narrative" ? (
                <motion.div
                  key="narrative-pane"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed text-left"
                >
                  <p>
                    Hello! I'm <strong>Hariharan</strong>, a Computer Science & Business Systems (CSBS) student with a strong interest in AI, Machine Learning, Web Development, and Cybersecurity. I'm a developer and tech enthusiast who loves turning ideas into digital experiences.
                  </p>
                  <p>
                    From AI-powered applications to interactive web solutions, I enjoy building projects that combine creativity with technology. I'm constantly learning, experimenting, and pushing myself to create meaningful and innovative solutions.
                  </p>
                  <p>
                    I genuinely enjoy learning new technologies, participating in technical events, and working on projects that challenge my problem-solving skills. Currently, my focus is directed on developing practical solutions with clean code while growing as a professional software engineer.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="interests-pane"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed text-left"
                >
                  <p>
                    Fusing business systems intelligence with modern computer science, I aim to maintain absolute architectural standards. Here is what drives my technical pursuits:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    <div className="bg-slate-50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex gap-2.5 items-start">
                      <Cpu className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-sans font-bold text-slate-950 dark:text-white">Machine Learning & AI</h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">Classifiers, classification indices, and neural prediction pipelines.</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-950/30 p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex gap-2.5 items-start">
                      <Code className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-sans font-bold text-slate-950 dark:text-white">Web Development</h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">Building beautiful, performant, and user-centered interactive products.</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-950/30 p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex gap-2.5 items-start">
                      <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-sans font-bold text-slate-950 dark:text-white">Cybersecurity</h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">Understanding secure networks, cryptographic guards, and secure web best practices.</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-950/30 p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex gap-2.5 items-start">
                      <BookOpen className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-sans font-bold text-slate-950 dark:text-white">Experimental Tech</h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">Continuous trials, technical event participation, and collaborative hackathons.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick Metrics display */}
          <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-3 gap-2 text-center">
            <div className="space-y-0.5">
              <span className="block text-xl font-display font-black text-indigo-600 dark:text-indigo-400">9.50</span>
              <span className="block text-[9px] font-mono text-slate-400 uppercase">B.Tech CGPA</span>
            </div>
            <div className="space-y-0.5 border-x border-slate-100 dark:border-slate-800/80">
              <span className="block text-xl font-display font-black text-purple-600 dark:text-purple-400 font-sans">REC</span>
              <span className="block text-[9px] font-mono text-slate-400 uppercase">Institution</span>
            </div>
            <div className="space-y-0.5">
              <span className="block text-xl font-display font-black text-pink-600 dark:text-pink-400">2028</span>
              <span className="block text-[9px] font-mono text-slate-400 uppercase">Graduation Yr</span>
            </div>
          </div>

        </div>

        {/* Right Part: A highly visual, simple profile/focus card without synapse sandbox */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-6 flex flex-col justify-between shadow-xl border border-slate-800 relative overflow-hidden group">
          {/* Decorative gradients */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-500/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-36 h-36 bg-purple-500/10 blur-3xl pointer-events-none" />

          <div className="space-y-5 relative z-10 text-left">
            <div className="flex justify-between items-start">
              <div>
                <span className="inline-block text-[9px] font-mono text-indigo-400 uppercase bg-indigo-500/20 px-2 py-0.5 rounded border border-indigo-400/20">Aspirations</span>
                <h3 className="text-base font-display font-extrabold text-white mt-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>My Engineering Core</span>
                </h3>
              </div>
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              I love turning conceptual designs into functional code. Blending creativity with software engineering teaches me to appreciate security parameters and machine learning models in equal parts. Here are my ongoing commitments:
            </p>
          </div>

          <div className="my-6 space-y-3 relative z-10 text-left">
            {[
              { title: "AI/ML Classification Solutions", description: "Architected models like SDLC Risk predictor with XGBoost forest algorithms." },
              { title: "Secure Full-Stack Platforms", description: "Unifying Express routing with secure, clean workflows." },
              { title: "Continuous Learning Loop", description: "Experimenting with cybersecurity frameworks and automated intelligence systems." }
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-950/40 p-3 rounded-2xl border border-slate-800 hover:border-indigo-500/40 transition">
                <h4 className="text-xs font-semibold text-indigo-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  <span>{item.title}</span>
                </h4>
                <p className="text-[10px] text-slate-400 mt-1 pl-3 leading-relaxed font-sans">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono text-indigo-400 relative z-10">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>REPRE_AGENT_ENGINE: READY</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
