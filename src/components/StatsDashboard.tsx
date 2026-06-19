import React from "react";
import { StudentStats } from "../types";
import { Code2, FileCheck, MessageSquareCode, GraduationCap, Briefcase } from "lucide-react";

interface StatsDashboardProps {
  stats: StudentStats;
  onViewCoding?: () => void;
  onViewCareerPath?: () => void;
}

export default function StatsDashboard({ stats, onViewCoding, onViewCareerPath }: StatsDashboardProps) {
  return (
    <div className="space-y-8 animate-fade-in duration-300">
      {/* Hero Banner with custom multi-gradient accent */}
      <div className="bg-white/[0.03] backdrop-blur-md p-8 rounded-2xl border border-white/[0.08] relative overflow-hidden shadow-2xl">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-br from-[#3B82F6]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
        
        <h1 className="text-3xl font-black text-white tracking-wide mb-2">
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE]">PlacementPro AI</span>
        </h1>
        <p className="text-gray-400 text-sm max-w-2xl leading-relaxed">
          A premium software engineering career trainer. Tackle algorithmic code problems, audit resumes against real metrics, mock technical interviews, and match with elite placement pathways.
        </p>
        
        <div className="flex gap-4 mt-6">
          <button 
            onClick={onViewCoding}
            className="px-5 py-2.5 bg-gradient-to-r from-[#6D28D9] via-[#3B82F6] to-[#06B6D4] hover:opacity-90 text-white font-semibold rounded-xl text-xs transition-all duration-300 shadow-lg shadow-[#3B82F6]/20 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            Practice Algorithms
          </button>
          <button 
            onClick={onViewCareerPath}
            className="px-5 py-2.5 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-gray-300 font-semibold rounded-xl text-xs transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            Explore Career Paths
          </button>
        </div>
      </div>

      {/* Student Progress Overview - KPI Cards Grid */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-500">Student Progress Overview</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          
          {/* PROBLEMS SOLVED */}
          <div className="bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] hover:border-white/[0.1] p-5 rounded-2xl transition-all hover:-translate-y-0.5 shadow-xl flex flex-col justify-between h-28">
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-black uppercase tracking-wider text-gray-400">Problems Solved</span>
              <Code2 className="w-4 h-4 text-purple-400" />
            </div>
            <h4 className="text-2xl font-black text-white mt-2 font-mono">
              {stats.problemsSolved ?? 0}
            </h4>
          </div>

          {/* ATS SCORE */}
          <div className="bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] hover:border-white/[0.1] p-5 rounded-2xl transition-all hover:-translate-y-0.5 shadow-xl flex flex-col justify-between h-28">
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-black uppercase tracking-wider text-gray-400">ATS Score</span>
              <FileCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <h4 className="text-2xl font-black text-white mt-2 font-mono">
              {stats.atsScore ?? 0}%
            </h4>
          </div>

          {/* MOCK INTERVIEWS */}
          <div className="bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] hover:border-white/[0.1] p-5 rounded-2xl transition-all hover:-translate-y-0.5 shadow-xl flex flex-col justify-between h-28">
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-black uppercase tracking-wider text-gray-400">Mock Interviews</span>
              <MessageSquareCode className="w-4 h-4 text-[#22d3ee]" />
            </div>
            <h4 className="text-2xl font-black text-white mt-2 font-mono">
              {stats.mockInterviewsCompleted ?? 0}
            </h4>
          </div>

          {/* APTITUDE SCORE */}
          <div className="bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] hover:border-white/[0.1] p-5 rounded-2xl transition-all hover:-translate-y-0.5 shadow-xl flex flex-col justify-between h-28">
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-black uppercase tracking-wider text-gray-400">Aptitude Score</span>
              <GraduationCap className="w-4 h-4 text-amber-400" />
            </div>
            <h4 className="text-2xl font-black text-white mt-2 font-mono">
              {stats.aptitudeScore ?? 0}%
            </h4>
          </div>

          {/* JOB APPLICATIONS */}
          <div className="bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.06] hover:border-white/[0.1] p-5 rounded-2xl transition-all hover:-translate-y-0.5 shadow-xl flex flex-col justify-between h-28">
            <div className="flex justify-between items-start">
              <span className="text-[9px] font-black uppercase tracking-wider text-gray-400">Applications Sent</span>
              <Briefcase className="w-4 h-4 text-[#3b82f6]" />
            </div>
            <h4 className="text-2xl font-black text-white mt-2 font-mono">
              {stats.jobApplicationsSent ?? 0}
            </h4>
          </div>

        </div>
      </div>
    </div>
  );
}