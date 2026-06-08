import { useState, useEffect } from "react";
import { Eye, ShieldAlert, BadgeInfo, Play, Pause, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ProctorLog } from "../types";

export default function ProctorSimulator() {
  const [behavior, setBehavior] = useState<"focus" | "drift" | "away" | "multiple">("focus");
  const [suspicionScore, setSuspicionScore] = useState<number>(3);
  const [logs, setLogs] = useState<ProctorLog[]>([]);
  const [isRunning, setIsRunning] = useState<boolean>(true);

  // Auto-generate realistic ticker logs based on selected behavior
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0];
      let newLog: ProctorLog;

      if (behavior === "focus") {
        setSuspicionScore(prev => Math.max(1, Math.min(6, prev + (Math.random() * 2 - 1))));
        newLog = {
          time: timeStr,
          status: "NOMINAL",
          severity: "low",
          message: `Dlib tracker mapped 68 facial landmarks. Gaze vector deviation: ${(Math.random() * 2).toFixed(2)}°. Face ID: #042.`
        };
      } else if (behavior === "drift") {
        setSuspicionScore(prev => Math.min(65, Math.max(35, prev + (Math.random() * 8 + 3))));
        newLog = {
          time: timeStr,
          status: "GAZE_DEV",
          severity: "medium",
          message: `Eye center offset bounds crossed (X: ${(Math.random() * 12 + 10).toFixed(1)} px). Suspect periodic desk lookup.`
        };
      } else if (behavior === "away") {
        setSuspicionScore(prev => Math.min(88, Math.max(70, prev + (Math.random() * 10 + 5))));
        newLog = {
          time: timeStr,
          status: "OBJ_LOST",
          severity: "high",
          message: "Landmark tracking lost! Primary facial candidate coordinates absent from webcam frame."
        };
      } else {
        setSuspicionScore(prev => Math.min(99, Math.max(85, prev + (Math.random() * 12 + 4))));
        newLog = {
          time: timeStr,
          status: "MULT_FACE",
          severity: "high",
          message: "Anomaly detection system flagged multiple candidates! High probability of third-party proxy intervention."
        };
      }

      setLogs(prev => [newLog, ...prev].slice(0, 5));
    }, 1500);

    return () => clearInterval(interval);
  }, [behavior, isRunning]);

  // Handle immediate state changes
  const handleBehaviorChange = (type: "focus" | "drift" | "away" | "multiple") => {
    setBehavior(type);
    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];
    
    let baseScore = 3;
    let initialLog: ProctorLog = {
      time: timeStr,
      status: "BEH_MOD",
      severity: "low",
      message: "Proctor calibration aligned. Switching vector mapping mode."
    };

    if (type === "focus") {
      baseScore = 4;
      initialLog = {
        time: timeStr,
        status: "CALIBRATE",
        severity: "low",
        message: "Calibration finalized. Face lock established within nominal assessment zone (gaze offset < 5°)."
      };
    } else if (type === "drift") {
      baseScore = 42;
      initialLog = {
        time: timeStr,
        status: "GAZE_DEV",
        severity: "medium",
        message: "Eye coordination drifting outside horizontal reference matrix limit. Flagged suspicious gaze deviation."
      };
    } else if (type === "away") {
      baseScore = 78;
      initialLog = {
        time: timeStr,
        status: "OUT_FRAME",
        severity: "high",
        message: "ALERT: Primary user candidate out of bounds or face obstructed. Tracking deactivated."
      };
    } else if (type === "multiple") {
      baseScore = 92;
      initialLog = {
        time: timeStr,
        status: "OVERLAP",
        severity: "high",
        message: "CRITICAL Anomaly: Segmented secondary face contours mapped. Flagging external object interference."
      };
    }

    setSuspicionScore(baseScore);
    setLogs(prev => [initialLog, ...prev].slice(0, 5));
  };

  const getGaugeColor = (score: number) => {
    if (score < 15) return "text-emerald-500 stroke-emerald-500";
    if (score < 45) return "text-amber-500 stroke-amber-500";
    return "text-rose-500 stroke-rose-500";
  };

  const getGaugeBg = (score: number) => {
    if (score < 15) return "bg-emerald-500/15 text-emerald-500 border-emerald-500/20";
    if (score < 45) return "bg-amber-500/15 text-amber-500 border-amber-500/20";
    return "bg-rose-500/15 text-rose-500 border-rose-500/20";
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col lg:flex-row">
      
      {/* Simulation Viewport Column */}
      <div className="p-6 lg:w-3/5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-rose-500" />
              <h4 className="text-md font-sans font-semibold text-slate-800 dark:text-slate-200">Real-Time CV Frame Tracking</h4>
            </div>
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                isRunning ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900" : "bg-slate-50 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isRunning ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`} />
                {isRunning ? "PROCESSING" : "PAUSED"}
              </span>
              <button
                onClick={() => setIsRunning(!isRunning)}
                className="p-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 transition"
                title={isRunning ? "Pause Engine" : "Resume Engine"}
              >
                {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 font-sans">
            Click on different test event scenarios below to emulate the online exam student's behaviors and examine OpenCV contour detection pipelines.
          </p>

          {/* Behavior Selecting Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
            {[
              { id: "focus", label: "Focused Study", desc: "Straight Gaze" },
              { id: "drift", label: "Side Drift", desc: "Eye Deflection" },
              { id: "away", label: "Face Absent", desc: "Observer Lost" },
              { id: "multiple", label: "Multi-User", desc: "Overlay Flags" }
            ].map((beh) => (
              <button
                key={beh.id}
                onClick={() => handleBehaviorChange(beh.id as any)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all font-sans text-center relative ${
                  behavior === beh.id
                    ? "border-rose-500 bg-rose-50/20 text-rose-700 dark:text-rose-400"
                    : "border-slate-100 dark:border-slate-800 bg-slate-5/50 dark:bg-slate-900/55 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <span className="text-xs font-bold leading-normal">{beh.label}</span>
                <span className="text-[10px] font-mono text-slate-400 mt-0.5">{beh.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Canvas Area simulating webcam mapping */}
        <div className="relative aspect-video w-full rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center shadow-inner">
          {/* Decorative Camera Lens Graphic */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
            <span className="w-1 h-1 bg-red-400 rounded-full animate-ping" />
          </div>

          {/* Dynamic Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none opacity-40" />

          {/* SIMULATED GRAPHICAL SCAN WIREFRAMES */}
          <AnimatePresence mode="popLayout">
            {behavior === "focus" && (
              <motion.div
                key="focus"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center flex flex-col items-center"
              >
                <div className="relative w-44 h-44 rounded-full border-2 border-emerald-500/50 flex items-center justify-center p-4">
                  {/* Facial Mesh Lines */}
                  <svg className="absolute inset-0 w-full h-full stroke-emerald-500/20 fill-none" viewBox="0 0 100 100">
                    <line x1="50" y1="10" x2="50" y2="90" strokeDasharray="3,3" />
                    <line x1="10" y1="50" x2="90" y2="50" strokeDasharray="3,3" />
                    {/* Eyebrows & Eyes Landmark wireframe */}
                    <path d="M25,40 Q35,36 45,40 M55,40 Q65,36 75,40" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="1" />
                    <circle cx="35" cy="48" r="5" className="stroke-emerald-400" />
                    <circle cx="65" cy="48" r="5" className="stroke-emerald-400" />
                    <circle cx="35" cy="48" r="1.5" className="fill-emerald-400" />
                    <circle cx="65" cy="48" r="1.5" className="fill-emerald-400" />
                    {/* Central Gaze Line */}
                    <line x1="35" y1="48" x2="35" y2="48" className="stroke-emerald-400 stroke-[1.5]" />
                    <line x1="65" y1="48" x2="65" y2="48" className="stroke-emerald-400 stroke-[1.5]" />
                    {/* Jawline mapping */}
                    <path d="M 20 50 Q 50 90 80 50" stroke="rgba(16, 185, 129, 0.6)" />
                    {/* Targeted Box */}
                    <rect x="15" y="25" width="70" height="60" rx="4" stroke="rgba(16, 185, 129, 0.8)" strokeWidth="1.5" className="animate-pulse" />
                  </svg>
                  <span className="text-[10px] font-mono text-emerald-400 absolute bottom-3 bg-slate-950 px-1.5 py-0.5 rounded animate-pulse">FACE_LOCK: ID#042</span>
                </div>
              </motion.div>
            )}

            {behavior === "drift" && (
              <motion.div
                key="drift"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center flex flex-col items-center"
              >
                <div className="relative w-44 h-44 rounded-full border-2 border-amber-500/40 flex items-center justify-center p-4">
                  {/* Eye Drift mesh wireframe */}
                  <svg className="absolute inset-0 w-full h-full stroke-amber-500/20 fill-none" viewBox="0 0 100 100">
                    <line x1="50" y1="10" x2="50" y2="90" strokeDasharray="3,3" />
                    <line x1="10" y1="50" x2="90" y2="50" strokeDasharray="3,3" />
                    <path d="M25,41 Q35,37 45,41 M55,41 Q65,37 75,41" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="1" />
                    <circle cx="35" cy="48" r="5" className="stroke-amber-400" />
                    <circle cx="65" cy="48" r="5" className="stroke-amber-400" />
                    
                    {/* Drift eyeballs - look far right */}
                    <circle cx="40" cy="48" r="1.5" className="fill-amber-500 stroke-amber-500" />
                    <circle cx="70" cy="48" r="1.5" className="fill-amber-500 stroke-amber-500" />
                    
                    {/* Gaze redirection arrow */}
                    <line x1="35" y1="48" x2="48" y2="48" className="stroke-rose-500 stroke-2" />
                    <polygon points="48,45 53,48 48,51" className="fill-rose-500" />
                    
                    <path d="M 20 50 Q 50 90 80 50" stroke="rgba(245, 158, 11, 0.4)" />
                    <rect x="15" y="25" width="70" height="60" rx="4" stroke="rgba(245, 158, 11, 0.7)" strokeWidth="1.5" />
                  </svg>
                  <span className="text-[10px] font-mono text-amber-400 absolute bottom-3 bg-slate-950 px-1.5 py-0.5 rounded">GAZE_OFFSET: -16.4°</span>
                </div>
              </motion.div>
            )}

            {behavior === "away" && (
              <motion.div
                key="away"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center flex flex-col items-center"
              >
                <div className="relative w-44 h-44 rounded-full border-2 border-red-500/20 flex items-center justify-center p-4">
                  {/* Empty mapping */}
                  <svg className="absolute inset-0 w-full h-full stroke-red-500/10 fill-none" viewBox="0 0 100 100">
                    <line x1="50" y1="10" x2="50" y2="90" strokeDasharray="3,3" />
                    <line x1="10" y1="50" x2="90" y2="50" strokeDasharray="3,3" />
                  </svg>
                  <div className="absolute top-1/2 -translate-y-1/2 text-center text-red-500 z-10 flex flex-col items-center gap-1 group">
                    <ShieldAlert className="w-8 h-8 animate-bounce text-red-500" />
                    <span className="text-[11px] font-mono font-bold tracking-widest bg-red-950/80 px-2 py-0.5 rounded border border-red-800">NO_CANDIDATE_FOUND</span>
                  </div>
                </div>
              </motion.div>
            )}

            {behavior === "multiple" && (
              <motion.div
                key="multiple"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center flex gap-6"
              >
                <div className="relative w-32 h-32 rounded-lg border-2 border-rose-500/50 flex items-center justify-center">
                  <svg className="absolute inset-0 w-full h-full fill-none" viewBox="0 0 100 100">
                    <circle cx="35" cy="45" r="4" className="stroke-rose-400" />
                    <circle cx="65" cy="45" r="4" className="stroke-rose-400" />
                    <rect x="10" y="20" width="80" height="65" rx="3" className="stroke-rose-500/70" />
                  </svg>
                  <span className="text-[9px] font-mono font-bold text-rose-400 absolute bottom-1 bg-slate-950 px-1 rounded animate-pulse">CANDIDATE_A</span>
                </div>

                <div className="relative w-32 h-32 rounded-lg border-2 border-red-600 border-dashed flex items-center justify-center">
                  <svg className="absolute inset-0 w-full h-full fill-none" viewBox="0 0 100 100">
                    <circle cx="35" cy="45" r="4" className="stroke-red-400" />
                    <circle cx="65" cy="45" r="4" className="stroke-red-400" />
                    <rect x="10" y="20" width="80" height="65" rx="3" className="stroke-red-500 stroke-2" />
                  </svg>
                  <span className="text-[9px] font-mono font-bold text-red-400 absolute bottom-1 bg-rose-950/90 px-1 rounded border border-red-500 animate-pulse">CANDIDATE_B</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Coordinate Stats Dashboard overlay */}
          <div className="absolute bottom-2 left-2 right-2 bg-slate-950/80 border border-slate-800 rounded px-2.5 py-1.5 flex justify-between font-mono text-[9px] text-slate-400 shadow-lg">
            <span>ROI Match: {behavior === "focus" ? "99.2%" : behavior === "drift" ? "88.5%" : "0.0%"}</span>
            <span>Frames: 30FPS</span>
            <span>Object Vector: {behavior === "focus" ? "(dx:0.0, dy:0.1)" : behavior === "drift" ? "(dx:14.2, dy:-1.5)" : "NULL"}</span>
          </div>
        </div>
      </div>

      {/* Analytics Gauge and Logs Column */}
      <div className="p-6 lg:w-2/5 md:border-l border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/35 flex flex-col justify-between">
        {/* Suspicion Score Dial Meter */}
        <div className="text-center flex flex-col items-center border-b border-slate-150 dark:border-slate-800 pb-5">
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">Live Assessment Verdict</span>
          
          <div className="relative flex items-center justify-center h-28 w-28 mb-3">
            {/* Round Gauge Circle */}
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="56"
                cy="56"
                r="44"
                className="stroke-slate-200 dark:stroke-slate-800 fill-none"
                strokeWidth="8"
              />
              <motion.circle
                cx="56"
                cy="56"
                r="44"
                className={`fill-none transition-colors duration-300 ${getGaugeColor(suspicionScore)}`}
                strokeWidth="8"
                strokeDasharray="276"
                initial={{ strokeDashoffset: 276 }}
                animate={{ strokeDashoffset: Math.round(276 - (276 * suspicionScore) / 100) }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-bold font-sans tracking-tight text-slate-800 dark:text-slate-100">
                {Math.round(suspicionScore)}%
              </span>
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Suspicion</span>
            </div>
          </div>

          <div className={`px-3 py-1 rounded-full text-xs font-sans font-bold border ${getGaugeBg(suspicionScore)}`}>
            {suspicionScore < 15
              ? "🟢 EXAM SECURE"
              : suspicionScore < 45
              ? "🟡 UNUSUAL ACTIVITY"
              : "🔴 SEVERE ANOMALY"}
          </div>
        </div>

        {/* Telemetry Logs Terminal */}
        <div className="mt-5 flex-1 flex flex-col justify-end">
          <div className="flex items-center gap-1.5 mb-2.5">
            <BadgeInfo className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">OpenCV Pipeline Telemetry</span>
          </div>

          <div className="font-mono text-[10px] bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-2 text-slate-300 min-h-[150px] shadow-inner">
            {logs.length === 0 && (
              <p className="text-slate-500 italic text-center py-8">Awaiting CV logging frames...</p>
            )}
            
            <AnimatePresence mode="popLayout">
              {logs.map((log, index) => (
                <motion.div
                  key={index + "-" + log.time}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-1.5 pb-1 border-b border-slate-800/20 last:border-0"
                >
                  <span className="text-slate-500 font-semibold shrink-0">[{log.time}]</span>
                  <span className={`px-1 rounded-sm text-[8px] font-bold shrink-0 ${
                    log.severity === 'high' ? "bg-rose-950 text-rose-400 border border-rose-800" : log.severity === 'medium' ? "bg-amber-950 text-amber-400 border border-amber-800" : "bg-slate-800 text-slate-400"
                  }`}>
                    {log.status}
                  </span>
                  <span className="text-slate-300 leading-normal line-clamp-2">{log.message}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
