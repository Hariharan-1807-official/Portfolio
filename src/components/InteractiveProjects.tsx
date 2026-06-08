import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, 
  Eye, 
  Terminal, 
  Database, 
  Sparkles, 
  Activity, 
  FileText, 
  Sliders, 
  ShieldAlert, 
  GitFork, 
  Layers, 
  ExternalLink, 
  ArrowRight,
  Code2,
  CheckCircle,
  TrendingUp,
  HeartPulse
} from "lucide-react";

export default function InteractiveProjects() {
  const [selectedProjectId, setSelectedProjectId] = useState<number>(0);

  // PROJECT 1: SDLC predictor states
  const [teamSize, setTeamSize] = useState<number>(15);
  const [urgency, setUrgency] = useState<number>(80);
  const [riskFactor, setRiskFactor] = useState<number>(40);
  const [predictedModel, setPredictedModel] = useState<string>("Agile/Scrum Framework");
  const [probWaterfall, setProbWaterfall] = useState<number>(15);
  const [probAgile, setProbAgile] = useState<number>(78);
  const [probDevOps, setProbDevOps] = useState<number>(7);

  useEffect(() => {
    // Mimics XGBoost forest weights formula calculation
    let w = 10;
    let a = 50;
    let d = 40;

    if (teamSize > 35) {
      w += 35;
      a -= 20;
    } else {
      a += 20;
    }

    if (urgency > 70) {
      a += 25;
      w -= 15;
      d += 15;
    }

    if (riskFactor > 60) {
      w += 30;
      a -= 15;
      d -= 15;
    } else {
      d += 20;
    }

    // Normalize probabilities to 100%
    const sum = w + a + d;
    const finalW = Math.round((w / sum) * 100);
    const finalA = Math.round((a / sum) * 100);
    const finalD = 100 - finalW - finalA;

    setProbWaterfall(finalW);
    setProbAgile(finalA);
    setProbDevOps(finalD);

    if (finalA >= finalW && finalA >= finalD) setPredictedModel("Agile/Scrum Iterative");
    else if (finalW >= finalA && finalW >= finalD) setPredictedModel("Waterfall Traditional");
    else setPredictedModel("DevOps Continuous pipeline");

  }, [teamSize, urgency, riskFactor]);

  // PROJECT 2: Eye proctor gaze tracking simulation
  const proctorGridRef = useRef<HTMLDivElement>(null);
  const [eyeX, setEyeX] = useState<number>(50);
  const [eyeY, setEyeY] = useState<number>(50);
  const [isBlinking, setIsBlinking] = useState<boolean>(false);
  const [driftIndex, setDriftIndex] = useState<number>(2);
  const [suspicionRating, setSuspicionRating] = useState<number>(14);

  const handleProctorMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!proctorGridRef.current) return;
    const box = proctorGridRef.current.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;
    setEyeX(x);
    setEyeY(y);

    // Calculate eye coordinate deviation from center (50, 50)
    const devX = Math.abs(x - 50);
    const devY = Math.abs(y - 50);
    const calculatedDrift = Math.round(Math.sqrt(devX * devX + devY * devY) * 0.15);
    setDriftIndex(calculatedDrift);
    
    // Suspicion rating updates as vector drift increases
    const newSuspicion = Math.min(100, Math.round(calculatedDrift * 11));
    setSuspicionRating(newSuspicion);
  };

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 140);
    }, 4200);
    return () => clearInterval(blinkInterval);
  }, []);



  // PROJECT 5: Text String syntax ATS analysis states
  const [atsScore, setAtsScore] = useState<number>(85);
  const [userText, setUserText] = useState<string>("I am a dedicated machine learning developer specializing in PyTorch and OpenCV.");
  const [keywordsMatched, setKeywordsMatched] = useState<string[]>(["PyTorch", "OpenCV"]);

  useEffect(() => {
    const list = ["pytorch", "tensorflow", "opencv", "xgboost", "python", "java", "nlp", "mysql", "linux", "gaze", "proctor", "medical"];
    const textLower = userText.toLowerCase();
    const found = list.filter(w => textLower.includes(w));
    
    // Capitalize matched elements
    const formatted = found.map(f => f === "nlp" || f === "ats" ? f.toUpperCase() : f.charAt(0).toUpperCase() + f.slice(1));
    setKeywordsMatched(formatted);

    // Dynamic ATS Scoring system calculation
    const base = 50 + found.length * 8;
    setAtsScore(Math.min(100, base));
  }, [userText]);

  // Project definitions metadata list
  const portfolioProjects = [
    {
      id: 0,
      name: "SDLC Risk Intelligence Platform",
      category: "XGBoost Classifier",
      tech: ["Python", "XGBoost", "Feature Engineering"],
      problem: "Software groups frequently select mismatched SDLC strategies (Agile, DevOps, Waterfall) without looking at risk dimensions, leading to delayed delivery pipelines.",
      solution: "Trained an XGBoost classification forest on 28 project variables to compute optimal models instantly. Implemented dynamic confidence indices and safety fallback branches.",
      impact: "Guarantees 85-90% classification accuracy, generates recommendation structures in < 1 second, and minimizes delivery planning mismatches by 40%.",
      github: "https://github.com/Hariharan-1807-official",
      visualizerTitle: "Decision Forest Classifier Simulator"
    },
    {
      id: 1,
      name: "AI Exam Proctor Model",
      category: "Computer Vision & Eye Gaze",
      tech: ["Python", "OpenCV", "Dlib Coordinates"],
      problem: "Remote evaluation environments have high security risks and require heavy human proctor overhead.",
      solution: "Engineered real-time landmark tracking modules identifying face position and 3D eye look vectors. Compiles facial drift angles into a numerical Suspicion Index Score.",
      impact: "Automates proctoring with robust detection, scales examinations securely, and provides comprehensive offline logs of student focus.",
      github: "https://github.com/Hariharan-1807-official",
      visualizerTitle: "Real-time Look Coordinates Simulator"
    },
    {
      id: 2,
      name: "WorkNest Workspace Platform",
      category: "Full-Stack System",
      tech: ["Express", "Node.js", "MySQL Transactions"],
      problem: "Teams suffer from fragmented operational hubs where chats, tasks, and asset databases are separated across disconnected systems.",
      solution: "Fused real-time notifications, project management channels, and team communication matrices into a single Express server with relational integrity guarantees.",
      impact: "Achieves near-zero message loss, reduces document lookup delay, and unifies standard company collaborations into a single deployment node.",
      github: "https://github.com/Hariharan-1807-official",
      visualizerTitle: "Express Concurrency Pipeline Sandbox"
    },
    {
      id: 3,
      name: "Early Alzheimer's Neural diagnosis",
      category: "Deep Neural Network",
      tech: ["TensorFlow", "Deep Learning", "Binary Classification"],
      problem: "Early diagnostic support analysis from raw patient clinical files is difficult and prone to false negatives.",
      solution: "Formulated layered feedforward classification models and trained them on patient clinical parameters to isolate diagnostic supporting indexes.",
      impact: "Provides clean diagnostic indicators, improves verification speeds for doctors, and validates neural network classification models for medical telemetry.",
      github: "https://github.com/Hariharan-1807-official",
      visualizerTitle: "MRI Tensor Slicing Diagnostic Simulator"
    },
    {
      id: 4,
      name: "Natural Language Resume Optimizer",
      category: "NLP Preprocessor",
      tech: ["Python", "NLP Regex Parser", "Text Metrics"],
      problem: "Candidates often struggle with structuring resume narratives according to industry keyword matches, failing scanner standards.",
      solution: "Built a customized NLP preprocessor parsing text input for essential tech vocabulary and mapping syntactic template alignments in real-time.",
      impact: "Automatically highlights missing tech stacks, scores outline structures instantly, and boosts scan viability metrics to secure standard approvals.",
      github: "https://github.com/Hariharan-1807-official",
      visualizerTitle: "Keyword Token ATS Analyzer Sandbox"
    }
  ];

  const currentProj = portfolioProjects[selectedProjectId];

  return (
    <section id="projects" className="space-y-8 scroll-mt-24 no-printScroll">
      
      {/* Narrative Section Header */}
      <div className="flex flex-col items-center text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-mono font-bold tracking-widest text-indigo-500 uppercase flex items-center gap-1.5">
          <GitFork className="w-3.5 h-3.5" />
          <span>Interactive Core Repos</span>
        </span>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
          Dedicated Repositories Showcase
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
          Select any project in the checklist below. See the creatively written narrative alongside a **live, fully integrated active emulator widget** that illustrates its core algorithmic concept!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
        
        {/* Left Side: Project Navigation Checklist & Descriptive Panel */}
        <div className={(selectedProjectId === 2 || selectedProjectId === 3) ? "lg:col-span-12 flex flex-col justify-between space-y-6" : "lg:col-span-6 flex flex-col justify-between space-y-6"}>
          
          {/* Flat horizontal buttons for rapid toggle */}
          <div className="grid grid-cols-5 gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
            {portfolioProjects.map((p) => {
              const isActive = selectedProjectId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedProjectId(p.id)}
                  className={`py-2 text-[10px] font-mono font-bold rounded-lg transition-all cursor-pointer ${
                    isActive
                      ? "bg-slate-900 text-white dark:bg-slate-800 shadow-sm"
                      : "text-slate-400 hover:text-slate-700 dark:hover:text-amber-400"
                  }`}
                >
                  P0{p.id + 1}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedProjectId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-md space-y-5 flex-1 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono text-indigo-500 dark:text-indigo-400 font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/20 px-2.5 py-0.5 rounded-full">
                      {currentProj.category}
                    </span>
                    <h3 className="text-lg font-sans font-extrabold text-slate-900 dark:text-white mt-1.5">
                      {currentProj.name}
                    </h3>
                  </div>
                </div>

                {/* Creative narrative blocks */}
                <div className="space-y-3.5 text-xs sm:text-sm">
                  <div className="space-y-1">
                    <span className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest">The Problem</span>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {currentProj.problem}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest">The AI Solution</span>
                    <p className="text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                      {currentProj.solution}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="block font-mono text-[9px] text-emerald-500 uppercase tracking-widest font-bold">Outcome & Impact</span>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed italic">
                      " {currentProj.impact} "
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1">
                  {currentProj.tech.map((t, idx) => (
                    <span key={idx} className="text-[9px] font-mono bg-slate-50 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-800">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Exporter links */}
                <a
                  href={currentProj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer bg-indigo-50/40 dark:bg-indigo-950/10 px-3 py-1.5 rounded-xl border border-indigo-100/30 dark:border-indigo-900/10"
                >
                  <span>Verify Codebase</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Right Side: COMPACT INTERACTIVE WIDGET EMULATOR */}
        {selectedProjectId !== 2 && selectedProjectId !== 3 && (
          <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 flex flex-col justify-between shadow-xl border border-slate-800/80 overflow-hidden relative">
          
          <div className="space-y-1.5 mb-4 border-b border-slate-800 pb-3">
            <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest block">Active Algorithm Sandbox Visualizer</span>
            <h4 className="text-sm font-display font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-pink-400 animate-pulse" />
              <span>{currentProj.visualizerTitle}</span>
            </h4>
          </div>

          {/* Dynamic Render according to selected tab */}
          <div className="flex-1 flex flex-col justify-center min-h-[290px]">
            <AnimatePresence mode="wait">
              
              {/* WIDGET 1: SDLC Forest Classifier */}
              {selectedProjectId === 0 && (
                <motion.div
                  key="widget-sdlc"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="space-y-5"
                >
                  <p className="text-[11px] text-slate-400 italic">
                    Change variables to recalculate the automated decision leaf path inside our simulated XGBoost tree algorithm.
                  </p>

                  <div className="space-y-3.5">
                    {/* Slider 1: Team size */}
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between font-mono text-[10px] text-slate-400">
                        <span>Team Developers:</span>
                        <span className="text-white font-bold">{teamSize}</span>
                      </div>
                      <input 
                        type="range" min="5" max="80" 
                        value={teamSize} 
                        onChange={(e) => setTeamSize(parseInt(e.target.value))}
                        className="w-full accent-indigo-500 bg-slate-800 rounded-lg appearance-none h-1.5"
                      />
                    </div>

                    {/* Slider 2: Urgency */}
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between font-mono text-[10px] text-slate-400">
                        <span>Delivery Speed Required:</span>
                        <span className="text-white font-bold">{urgency}%</span>
                      </div>
                      <input 
                        type="range" min="10" max="100" 
                        value={urgency} 
                        onChange={(e) => setUrgency(parseInt(e.target.value))}
                        className="w-full accent-indigo-500 bg-slate-800 rounded-lg appearance-none h-1.5"
                      />
                    </div>

                    {/* Slider 3: Risk Factor */}
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between font-mono text-[10px] text-slate-400">
                        <span>Vulnerability Risk Tolerance:</span>
                        <span className="text-white font-bold">{riskFactor}%</span>
                      </div>
                      <input 
                        type="range" min="10" max="100" 
                        value={riskFactor} 
                        onChange={(e) => setRiskFactor(parseInt(e.target.value))}
                        className="w-full accent-indigo-500 bg-slate-800 rounded-lg appearance-none h-1.5"
                      />
                    </div>
                  </div>

                  {/* Prediction Output */}
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-indigo-400" />
                      <span className="text-[10px] font-mono text-slate-400 uppercase">Computed Optimal Leaf Node:</span>
                    </div>
                    <div className="text-sm font-sans font-extrabold text-indigo-300 bg-indigo-500/10 p-2.5 rounded-lg border border-indigo-500/20 text-center">
                      {predictedModel}
                    </div>

                    {/* Simple bar charts of confidence */}
                    <div className="space-y-2 pt-1">
                      <div className="space-y-0.5 text-[9px] font-mono text-slate-400">
                        <div className="flex justify-between"><span>Agile Prob:</span><span>{probAgile}%</span></div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-indigo-500 h-full transition-all duration-300" style={{ width: `${probAgile}%` }} />
                        </div>
                      </div>
                      <div className="space-y-0.5 text-[9px] font-mono text-slate-400">
                        <div className="flex justify-between"><span>Waterfall Prob:</span><span>{probWaterfall}%</span></div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-yellow-500 h-full transition-all duration-300" style={{ width: `${probWaterfall}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* WIDGET 2: Eye Proctor Tracker */}
              {selectedProjectId === 1 && (
                <motion.div
                  key="widget-proctor"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="space-y-4"
                >
                  <p className="text-[11px] text-slate-450">
                    Hover and slide your cursor around inside the tracking monitor below. Watch how OpenCV gaze look direction vectors map in real-time.
                  </p>

                  <div 
                    ref={proctorGridRef}
                    onMouseMove={handleProctorMouseMove}
                    className="h-36 bg-slate-950 rounded-2xl relative border border-slate-800 cursor-crosshair overflow-hidden flex items-center justify-center"
                  >
                    {/* Tech scan grid lines overlays */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#33415510_1px,transparent_1px),linear-gradient(to_bottom,#33415510_1px,transparent_1px)] bg-[size:16px_16px]" />
                    
                    {/* Mathematical concentric rings */}
                    <div className="absolute w-24 h-24 rounded-full border border-slate-800/60 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full border border-indigo-500/20" />
                    </div>

                    <div className="absolute top-2 left-3 text-[8px] font-mono text-slate-500">
                      FEED_RESOLUTIONS: 640x480px
                    </div>

                    {/* Camera feedback text indicator */}
                    <div className="absolute top-2 right-3 text-[8px] font-mono text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      <span>CAM_STABLE</span>
                    </div>

                    {/* Mock eyeball visual targets */}
                    <div className="flex gap-12 relative z-10">
                      {[1, 2].map((idx) => (
                        <div key={idx} className="w-10 h-10 bg-slate-900 border border-slate-700 rounded-full flex items-center justify-center relative overflow-hidden">
                          {/* Sclera & Iris */}
                          <div 
                            className="w-5.5 h-5.5 bg-indigo-500/90 rounded-full flex items-center justify-center relative transition-all duration-75 ease-out"
                            style={{
                              transform: `translate(${(eyeX - 50) * 0.12}px, ${(eyeY - 50) * 0.12}px)`
                            }}
                          >
                            {/* Pupil */}
                            <div className={`w-3.5 h-3.5 bg-black rounded-full transition-all duration-100 ${isBlinking ? "scale-y-0" : "scale-y-100"}`} />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Gaze tracking cursor crosshairs laser */}
                    <div 
                      className="absolute w-5 h-5 border border-dashed border-pink-500 rounded-full pointer-events-none transition-all duration-75 ease-out flex items-center justify-center text-[7px] font-mono"
                      style={{ left: `${eyeX}%`, top: `${eyeY}%`, transform: 'translate(-50%, -50%)' }}
                    >
                      <div className="w-1 h-1 bg-pink-500 rounded-full" />
                    </div>
                  </div>

                  {/* Gaze tracking scoring panel indices */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="block text-[9px] font-mono text-slate-400">EYE DRIFT COORDINATES</span>
                      <span className="text-xs font-mono font-bold text-white">X={eyeX.toFixed(1)} / Y={eyeY.toFixed(1)}</span>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="block text-[9px] font-mono text-slate-400">SUSPICION RATIO ENGINE</span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`text-xs font-mono font-bold ${suspicionRating > 35 ? "text-rose-500" : "text-emerald-400"}`}>
                          {suspicionRating}%
                        </span>
                        <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div className={`h-full transition-all ${suspicionRating > 35 ? "bg-rose-500" : "bg-emerald-500"}`} style={{ width: `${suspicionRating}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* WIDGET 3: WorkNest Production Architecture (Static Card Overview) */}
              {selectedProjectId === 2 && (
                <motion.div
                  key="widget-nest"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="space-y-4 text-left"
                >
                  <p className="text-[11.5px] text-slate-300 leading-relaxed font-sans">
                    This project operates as a compiled standalone production microservice. To secure robust transactional throughput, client-side emulation has been bypassed in favor of native terminal optimization.
                  </p>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 font-mono">
                    <span className="text-indigo-400 text-[10px] uppercase font-bold tracking-wider block">⚡ Backend Microservices Architecture</span>
                    
                    <div className="space-y-2 text-[11px] text-slate-300">
                      <div className="flex justify-between border-b border-slate-800 pb-1.5">
                        <span className="text-emerald-400 font-bold">GET /api/v1/workspace</span>
                        <span className="text-slate-500">200 OK</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-800 pb-1.5">
                        <span className="text-emerald-400 font-bold">POST /api/v1/tasks/create</span>
                        <span className="text-slate-500">201 Created</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-800 pb-1.5">
                        <span className="text-emerald-400 font-bold">PATCH /api/v1/tasks/status</span>
                        <span className="text-slate-500">202 Accepted</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-400 font-bold">DELETE /api/v1/tasks/remove</span>
                        <span className="text-slate-500">204 No Content</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] space-y-1">
                    <div className="font-sans font-bold text-slate-400 text-[9.5px] uppercase tracking-wider">Relational Integrity Guard</div>
                    <p className="text-[10px] text-slate-500 font-sans leading-relaxed">
                      Maintains ACID compliance across project tasks with transactional safety locks configured directly in MySQL database pools to prevent data race conditions.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* WIDGET 4: Alzheimer MRI Deep NN Architecture (Static Card Overview) */}
              {selectedProjectId === 3 && (
                <motion.div
                  key="widget-mri"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="space-y-4 text-left"
                >
                  <p className="text-[11.5px] text-slate-300 leading-relaxed font-sans">
                    Classification of medical imagery requires heavy, full-precision GPU prediction weights. Client-side sliders are removed to ensure diagnostic clinical accuracy in dedicated server environments.
                  </p>

                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 font-mono" style={{ borderColor: '#1e293b' }}>
                    <span className="text-purple-400 text-[10px] uppercase font-bold tracking-wider block font-sans">🧠 Neural Network Layer Breakdown</span>
                    
                    <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                      <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                        <span className="text-indigo-400 block font-bold">1. Convolution & Pool</span>
                        <span className="text-slate-400 text-[9px]">Extracts spatial brain ventricular features.</span>
                      </div>
                      <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                        <span className="text-indigo-400 block font-bold">2. Flatten & Dense</span>
                        <span className="text-slate-400 text-[9px]">Maps multivariable spatial tensors.</span>
                      </div>
                      <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                        <span className="text-indigo-400 block font-bold">3. Feedforward</span>
                        <span className="text-slate-400 text-[9px]">Synthesizes deep diagnostic parameters.</span>
                      </div>
                      <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                        <span className="text-indigo-400 block font-bold">4. Softmax Class</span>
                        <span className="text-slate-400 text-[9px]">Generates binary risk indices (94.5%).</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-[11px] flex justify-between items-center text-slate-400 font-sans">
                    <span>Target Voxel Slices: <strong className="text-white">120 layers</strong></span>
                    <span>Expected accuracy: <strong className="text-emerald-400 font-bold">94.5%</strong></span>
                  </div>
                </motion.div>
              )}

              {/* WIDGET 5: ATS Vocabulary Preprocessor */}
              {selectedProjectId === 4 && (
                <motion.div
                  key="widget-resume"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="space-y-4"
                >
                  <p className="text-[11px] text-slate-450">
                    Type and add resume phrasing metrics below. Watch our NLP keyword optimizer dynamically build high-value ATS scores.
                  </p>

                  <div className="space-y-1.5">
                    <span className="block text-[9px] font-mono text-slate-400 uppercase">Input Phrasing:</span>
                    <textarea
                      rows={2}
                      value={userText}
                      onChange={(e) => setUserText(e.target.value)}
                      placeholder="e.g. Trained XGBoost models to optimize PyTorch algorithms..."
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:outline-none rounded-xl p-2 px-3 text-xs font-sans resize-none text-slate-200"
                    />
                  </div>

                  {/* Scoring and matching tokens */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {/* Keyword matches */}
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                      <span className="block text-[8px] font-mono text-slate-500 uppercase pb-1">Token Keywords Matched:</span>
                      <div className="flex flex-wrap gap-1 max-h-[52px] overflow-y-auto">
                        {keywordsMatched.length > 0 ? (
                          keywordsMatched.map((k, i) => (
                            <span key={i} className="text-[8px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.5 rounded">
                              {k}
                            </span>
                          ))
                        ) : (
                          <span className="text-[9px] font-mono text-slate-600 italic">No core keywords matched yet</span>
                        )}
                      </div>
                    </div>

                    {/* ATS gauge score */}
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex flex-col justify-center">
                      <span className="block text-[8px] font-mono text-slate-500 uppercase">ATS optimization score:</span>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-md font-mono font-black text-white">{atsScore}/100</span>
                        <div className="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full transition-all duration-300" 
                            style={{ width: `${atsScore}%` }} 
                          />
                        </div>
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Widget footer metadata metrics */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[9px] font-mono text-slate-500 relative">
            <span>MODEL_SOURCE: CLIENT_SANDBOX</span>
            <span>LATENCY: 0MS (LOCAL_CACHE)</span>
          </div>

        </div>
        )}

      </div>
    </section>
  );
}
