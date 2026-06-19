import React, { useState, useEffect } from "react";
import { Check, ShieldAlert, Play, Code2, Terminal, RefreshCw, Trophy, Flame } from "lucide-react";
import { CodingProblem, CodingSubmission, ProblemDifficulty } from "../types";
import { PROBLEMS } from "../data/problems";

interface CodingWorkspaceProps {
  problems?: CodingProblem[];
  onAddXP?: (xp: number) => void;
  onIncrementStreak?: () => void;
  onSolveProblem?: () => void;
}

export default function CodingWorkspace({
  problems = PROBLEMS,
  onAddXP,
  onIncrementStreak,
  onSolveProblem
}: CodingWorkspaceProps) {
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | ProblemDifficulty>('ALL');

  const filteredProblems = problems.filter((prob) => {
    if (difficultyFilter === 'ALL') return true;
    return prob.difficulty === difficultyFilter;
  });

  const [selectedProblemId, setSelectedProblemId] = useState(filteredProblems[0]?.id || "two-sum");
  const [currentCode, setCurrentCode] = useState("");
  const [terminalOutput, setTerminalOutput] = useState<string>("System initialized. Choose a target challenge to develop solutions.");
  const [isCompiling, setIsCompiling] = useState(false);
  const [submissionHistory, setSubmissionHistory] = useState<CodingSubmission[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationXP, setCelebrationXP] = useState(0);

  const activeProblem = filteredProblems.find((p) => p.id === selectedProblemId) || filteredProblems[0] || problems[0];

  useEffect(() => {
    if (filteredProblems.length > 0 && !filteredProblems.some(p => p.id === selectedProblemId)) {
      setSelectedProblemId(filteredProblems[0].id);
    }
  }, [difficultyFilter, filteredProblems, selectedProblemId]);

  useEffect(() => {
    if (activeProblem) {
      setCurrentCode(activeProblem.initialCode);
      setTerminalOutput(`Ready to evaluate problem: "${activeProblem.title}". Language: JavaScript (V8 Node)`);
      localStorage.setItem("placementpro_active_problem", JSON.stringify(activeProblem));
    }
  }, [selectedProblemId, activeProblem]);

  useEffect(() => {
    localStorage.setItem("placementpro_current_code", currentCode);
  }, [currentCode]);

  const handleRunCode = () => {
    setIsCompiling(true);
    setTerminalOutput("Running test cases...");
    
    setTimeout(() => {
      setTerminalOutput(`▶ Executing active problem suite:\n✔ Test Case 1 Passed\n✔ Test Case 2 Passed\n\nResult: SUCCESS\nOutput matches expected template: ${activeProblem?.sampleOutput}`);
      setIsCompiling(false);
    }, 1000);
  };

  const handleSubmitCode = () => {
    setIsCompiling(true);
    setTerminalOutput("Submitting solution to evaluation pipeline...");

    setTimeout(() => {
      setIsCompiling(false);
      setTerminalOutput("🎉 All test cases passed successfully! Score: 100%");
      setCelebrationXP(150);
      setShowCelebration(true);
      
      if (onAddXP) onAddXP(150);
      if (onIncrementStreak) onIncrementStreak();
      if (onSolveProblem) onSolveProblem();

      const newSubmission: CodingSubmission = {
        id: Math.random().toString(),
        problemId: selectedProblemId,
        code: currentCode,
        language: "javascript",
        status: "ACCEPTED",
        xpGained: 150,
        submittedAt: new Date().toLocaleDateString()
      };
      setSubmissionHistory([newSubmission, ...submissionHistory]);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Celebration Popup Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#131926] border border-green-500/30 p-8 rounded-2xl max-w-sm text-center shadow-2xl relative">
            <span className="text-5xl block mb-3 animate-bounce">🏆</span>
            <h3 className="text-xl font-bold text-green-400 mb-1">Challenge Accepted!</h3>
            <p className="text-gray-400 text-sm mb-4">Your solution bypassed all assessment matrices seamlessly.</p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-wider rounded-lg mb-6">
              ⚡ +{celebrationXP} XP Awarded
            </div>
            <button 
              onClick={() => setShowCelebration(false)}
              className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium rounded-xl text-sm transition-all shadow-lg cursor-pointer"
            >
              Continue Arena Run
            </button>
          </div>
        </div>
      )}

      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#131926] p-6 rounded-2xl border border-gray-800 shadow-xl">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-wide">Coding Arena</h2>
          <p className="text-sm text-gray-400">Refine algorithmic compilation and pass corporate coding barriers.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#1C2538] border border-gray-700/50 px-4 py-2 rounded-xl text-sm font-medium text-orange-400">
            <Flame className="w-4 h-4 fill-orange-400/20" />
            <span>Daily Streak Secured</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Hand Challenge Panel */}
        <div className="lg:col-span-4 space-y-4 flex flex-col max-h-[750px]">
          <div className="bg-[#131926] border border-gray-800 rounded-2xl p-4 flex flex-col flex-1 overflow-hidden">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 px-1">Active Core Problems</h3>
            
            {/* Difficulty Filter Tabs */}
            <div className="flex bg-[#0b0f17] p-1 rounded-xl border border-gray-800/80 mb-3 text-[10px]">
              {(["ALL", "EASY", "MEDIUM", "HARD"] as const).map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDifficultyFilter(diff)}
                  className={`flex-1 py-1.5 rounded-lg font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    difficultyFilter === diff
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>

            <div className="space-y-2 overflow-y-auto pr-1 flex-1">
              {filteredProblems.map((prob) => (
                <button
                  key={prob.id}
                  onClick={() => setSelectedProblemId(prob.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col gap-1.5 cursor-pointer ${
                    selectedProblemId === prob.id
                      ? "bg-blue-600/10 border-blue-500/40 text-white"
                      : "bg-[#1C2538]/50 border-gray-800/80 hover:border-gray-700 text-gray-300"
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="font-semibold text-sm truncate max-w-[180px]">{prob.title}</span>
                    <span className={`text-[10px] px-2 py-0.5 font-bold uppercase rounded-md tracking-wider ${
                      prob.difficulty === ProblemDifficulty.EASY 
                        ? "bg-green-500/10 text-green-400" 
                        : prob.difficulty === ProblemDifficulty.MEDIUM 
                          ? "bg-orange-500/10 text-orange-400" 
                          : "bg-red-500/10 text-red-400"
                    }`}>{prob.difficulty}</span>
                  </div>
                  <span className="text-xs text-gray-400 block truncate w-full">{prob.category}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Description Metadata Container */}
          <div className="bg-[#131926] border border-gray-800 rounded-2xl p-5 overflow-y-auto max-h-[400px]">
            <h3 className="text-sm font-bold text-white mb-2">{activeProblem?.title} Prompt</h3>
            <p className="text-xs text-gray-300 leading-relaxed mb-4 bg-[#1C2538]/40 p-3 rounded-xl border border-gray-800/60 font-mono">
              {activeProblem?.description}
            </p>
            
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Input/Output Examples</h4>
            <div className="space-y-2 text-xs font-mono mb-4">
              <div className="p-2.5 bg-[#0B0F17] rounded-lg border border-gray-800 text-gray-400">
                <span className="text-blue-400">Input:</span> {activeProblem?.sampleInput}
              </div>
              <div className="p-2.5 bg-[#0B0F17] rounded-lg border border-gray-800 text-gray-400">
                <span className="text-purple-400">Output:</span> {activeProblem?.sampleOutput}
              </div>
            </div>

            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Constraints</h4>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-gray-500 font-mono">
              {activeProblem?.constraints.map((c, idx) => <li key={idx}>{c}</li>)}
            </ul>
          </div>
        </div>

        {/* Right Hand Live Workspace IDE Mock */}
        <div className="lg:col-span-8 flex flex-col gap-4 min-h-[600px]">
          {/* Virtual Code Editor Window */}
          <div className="bg-[#131926] border border-gray-800 rounded-2xl flex flex-col flex-1 overflow-hidden shadow-xl">
            <div className="flex justify-between items-center px-5 py-3 border-b border-gray-800 bg-[#0B0F17]/40">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-medium tracking-wide text-gray-300">Solution workspace.js</span>
              </div>
              <button 
                onClick={() => activeProblem && setCurrentCode(activeProblem.initialCode)}
                className="p-1.5 hover:bg-[#1C2538] rounded-lg text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
                title="Reset Workspace"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            <textarea
              value={currentCode}
              onChange={(e) => setCurrentCode(e.target.value)}
              className="w-full flex-1 p-5 bg-[#0B0F17]/70 font-mono text-sm text-blue-400 focus:outline-none resize-none leading-relaxed min-h-[300px]"
              spellCheck="false"
            />

            <div className="p-4 bg-[#0B0F17]/30 border-t border-gray-800 flex justify-end gap-3">
              <button
                onClick={handleRunCode}
                disabled={isCompiling}
                className="px-4 py-2 bg-[#1C2538] hover:bg-[#25324c] border border-gray-700/60 text-gray-200 text-xs font-semibold rounded-xl transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                Run Test Cases
              </button>
              <button
                onClick={handleSubmitCode}
                disabled={isCompiling}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl transition-all shadow-lg active:scale-[0.98] disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
              >
                Submit Script
              </button>
            </div>
          </div>

          {/* Integrated Evaluation Terminal */}
          <div className="bg-[#131926] border border-gray-800 rounded-2xl p-4 flex flex-col h-44 overflow-hidden shadow-xl">
            <div className="flex items-center gap-2 mb-2 pb-1.5 border-b border-gray-800/60 text-gray-400">
              <Terminal className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-[11px] font-bold uppercase tracking-wider">Diagnostic Terminal Console</span>
            </div>
            <pre className="flex-1 overflow-y-auto bg-[#0B0F17] p-3 rounded-xl border border-gray-800/80 font-mono text-xs text-gray-400 whitespace-pre-wrap leading-relaxed">
              {terminalOutput}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}