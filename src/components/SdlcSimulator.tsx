import { useState, useEffect } from "react";
import { Play, Settings, AlertCircle, CheckCircle2, Cpu, BarChart2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function SdlcSimulator() {
  const [complexity, setComplexity] = useState<number>(6);
  const [teamSize, setTeamSize] = useState<number>(12);
  const [deployFrequency, setDeployFrequency] = useState<string>("weekly");
  const [reliability, setReliability] = useState<string>("high");
  
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [logMessages, setLogMessages] = useState<string[]>([]);
  const [results, setResults] = useState<{
    scrum: number;
    kanban: number;
    waterfall: number;
    devops: number;
    bestOption: string;
    description: string;
  } | null>(null);

  const handlePredict = () => {
    setIsAnalyzing(true);
    setResults(null);
    setLogMessages([]);

    const steps = [
      "🔄 Initializing XGBoost tree structure (28 project features mapped)...",
      "📊 Parsing features: Complexity Score = " + complexity + "/10, Team Size = " + teamSize + " builders...",
      "⚙️ Evaluating branching entropy against historic methodology benchmarks...",
      "🧠 Executing tree traversal (Depth: 6, Estimators: 100)...",
      "✔️ Calculation finished in 45ms. Generating confidence score matrix..."
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setLogMessages(prev => [...prev, step]);
        if (idx === steps.length - 1) {
          calculateOutput();
        }
      }, (idx + 1) * 450);
    });
  };

  const calculateOutput = () => {
    setTimeout(() => {
      // Basic deterministic algorithm simulating machine learning prediction
      let scrum = 60 + (10 - complexity) * 2;
      let kanban = 50 + (25 - teamSize) * 1.5;
      let waterfall = 10 + (complexity * 5) + (reliability === "extreme" ? 30 : 0);
      let devops = 40 + (deployFrequency === "daily" ? 40 : deployFrequency === "weekly" ? 20 : 0) + (complexity * 2);

      // Constraints and norms
      if (teamSize > 25) {
        scrum -= 15;
        kanban += 10;
      }
      if (complexity > 8) {
        kanban -= 15;
        devops += 15;
      }

      // Clamp between 5 and 98
      scrum = Math.max(5, Math.min(98, Math.round(scrum)));
      kanban = Math.max(5, Math.min(98, Math.round(kanban)));
      waterfall = Math.max(5, Math.min(98, Math.round(waterfall)));
      devops = Math.max(5, Math.min(98, Math.round(devops)));

      let bestOption = "Scrum Framework";
      let description = "Based on your medium team size and standard iteration cycle, Scrum provides the strongest structure for milestone tracking.";

      const highest = Math.max(scrum, kanban, waterfall, devops);
      if (highest === devops) {
        bestOption = "Agile Continuous DevOps";
        description = "High deployment frequency combined with technical complexity requires the robust automated testing and pipeline integration of unified DevOps topologies.";
      } else if (highest === kanban) {
        bestOption = "Kanban System";
        description = "Your environment benefits most from a continuous visual workflow, allowing highly responsive adjustments to backlog items with minimal overhead.";
      } else if (highest === waterfall) {
        bestOption = "Traditional Predictive (Waterfall)";
        description = "Extreme reliability parameters combined with elaborate complexity require rigid phase-gate planning, meticulous requirements, and comprehensive documentation.";
      }

      setResults({
        scrum,
        kanban,
        waterfall,
        devops,
        bestOption,
        description
      });
      setIsAnalyzing(false);
    }, 450);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row">
      {/* Controls Column */}
      <div className="p-6 md:w-1/2 border-r border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-4">
          <Settings className="w-5 h-5 text-indigo-500" />
          <h4 className="text-md font-sans font-semibold text-slate-800 dark:text-slate-200">SDLC Parameters Simulator</h4>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          Adjust the parameters of your software project to see how the XGBoost recommendation engine estimates and weights methodology suitability.
        </p>

        <div className="space-y-5">
          {/* Complexity Slider */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-600 dark:text-slate-400">Project Complexity</span>
              <span className="text-indigo-500 font-bold">{complexity} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={complexity}
              onChange={(e) => setComplexity(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Team Size */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-600 dark:text-slate-400">Team Size (Engineers)</span>
              <span className="text-purple-500 font-bold">{teamSize} contributors</span>
            </div>
            <input
              type="range"
              min="2"
              max="50"
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>

          {/* Deployment Frequency */}
          <div>
            <label className="block text-xs font-mono text-slate-600 dark:text-slate-400 mb-1.5">
              Target Release Cycle
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["daily", "weekly", "monthly"].map((freq) => (
                <button
                  key={freq}
                  onClick={() => setDeployFrequency(freq)}
                  className={`text-xs px-2.5 py-1.5 rounded-lg border-2 font-sans font-medium transition-all ${
                    deployFrequency === freq
                      ? "border-indigo-500 bg-indigo-50/20 text-indigo-600 dark:text-indigo-400"
                      : "border-slate-100 dark:border-slate-800 bg-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  {freq.charAt(0).toUpperCase() + freq.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Reliability Threshold */}
          <div>
            <label className="block text-xs font-mono text-slate-600 dark:text-slate-400 mb-1.5">
              Security & Reliability Weight
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["low", "high", "extreme"].map((rel) => (
                <button
                  key={rel}
                  onClick={() => setReliability(rel)}
                  className={`text-xs px-2.5 py-1.5 rounded-lg border-2 font-sans font-medium transition-all ${
                    reliability === rel
                      ? "border-purple-500 bg-purple-50/20 text-purple-600 dark:text-purple-400"
                      : "border-slate-100 dark:border-slate-800 bg-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  {rel.charAt(0).toUpperCase() + rel.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Predict Action */}
          <button
            onClick={handlePredict}
            disabled={isAnalyzing}
            className="w-full flex items-center justify-center gap-2 mt-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-sans font-semibold rounded-xl text-sm shadow-md transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Cpu className="w-4 h-4 animate-spin" />
                <span>Running XGBoost Trees...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Run Recommendation Engine</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Terminal and Output Column */}
      <div className="p-6 md:w-1/2 bg-slate-950 dark:bg-slate-950/80 text-slate-200 flex flex-col justify-between min-h-[350px]">
        <div>
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
            </div>
            <span className="text-[10px] font-mono text-slate-500">sdlc_xgboost_regressor.py</span>
          </div>

          {/* Model Logs */}
          <div className="font-mono text-xs space-y-1 my-3 overflow-hidden">
            {logMessages.length === 0 && !isAnalyzing && (
              <p className="text-slate-500 italic">Configure constraints on the left and click execute to trigger live prediction calculations...</p>
            )}
            
            {logMessages.map((msg, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className={idx === logMessages.length - 1 && isAnalyzing ? "text-indigo-400" : "text-slate-300"}
              >
                {msg}
              </motion.p>
            ))}
          </div>
        </div>

        {/* Results Visual Presentation */}
        <AnimatePresence mode="wait">
          {results && !isAnalyzing && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="border-t border-slate-800 pt-4 mt-2"
            >
              <div className="flex items-center gap-2 mb-2 text-indigo-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono font-bold tracking-wider uppercase">Recommendation Result</span>
              </div>
              <p className="text-sm font-sans font-bold text-white mb-1">
                🏆 Best Match: <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">{results.bestOption}</span>
              </p>
              <p className="text-[11px] font-sans text-slate-400 leading-relaxed mb-4">
                {results.description}
              </p>

              {/* Suitability Matrix (Interactive visual bars) */}
              <div className="space-y-1.5 text-[10px] font-mono">
                {[
                  { name: "Continuous DevOps", val: results.devops, color: "bg-indigo-500" },
                  { name: "Agile Scrum Method", val: results.scrum, color: "bg-emerald-500" },
                  { name: "Responsive Kanban", val: results.kanban, color: "bg-purple-500" },
                  { name: "Phase Gate Waterfall", val: results.waterfall, color: "bg-amber-500" }
                ]
                  .sort((a, b) => b.val - a.val)
                  .map((item, id) => (
                    <div key={id} className="space-y-0.5">
                      <div className="flex justify-between text-[10px] font-semibold">
                        <span className="text-slate-400">{item.name}</span>
                        <span className="text-slate-200">{item.val}% Confidence</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.val}%` }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className={`h-full ${item.color}`}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
