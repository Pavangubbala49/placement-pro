import React, { useState } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  BookOpen, 
  Terminal, 
  FileText, 
  Award, 
  Briefcase, 
  TrendingUp, 
  User as UserIcon, 
  Flame, 
  ChevronLeft, 
  ChevronRight, 
  RefreshCw, 
  LogOut,
  Zap,
  CheckCircle,
  AlertCircle,
  Compass
} from "lucide-react";
import { StudentStats } from "../types";

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  stats: StudentStats;
  onResetStats: () => void;
  isLoadingStats?: boolean;
}

export default function DashboardLayout({
  children,
  activeTab,
  setActiveTab,
  stats,
  onResetStats,
  isLoadingStats = false
}: DashboardLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Calculates percentage toward next level (400 XP per level model)
  const xpInCurrentLevel = stats.xp % 400;
  const xpProgressPercent = Math.min(100, (xpInCurrentLevel / 400) * 100);

  const navigationItems = [
    { id: "dashboard", label: "Stats Dashboard", icon: TrendingUp },
    { id: "career-path", label: "Career Path", icon: Compass },
    { id: "resume-ai", label: "Resume AI", icon: FileText },
    { id: "coding-workspace", label: "Coding Workspace", icon: Terminal },
    { id: "aptitude", label: "Aptitude & Reasoning", icon: BookOpen },
    { id: "interviews", label: "Mock Interviews", icon: Award },
    { id: "job-drives", label: "Job Drives", icon: Briefcase },
  ];

  return (
    <div className="min-h-screen bg-[#070709] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/40 via-black to-black text-zinc-100 flex flex-col md:flex-row transition-all duration-300">
      
      {/* 1. COLLAPSIBLE SIDEBAR NAVIGATION */}
      <motion.aside 
        id="sidebar-container"
        animate={{ width: isCollapsed ? "80px" : "280px" }}
        className="glass-panel border-r border-white/5 flex flex-col justify-between h-[100vh] sticky top-0 z-30 transition-shadow duration-300 shrink-0 hidden md:flex"
      >
        <div className="p-4 flex flex-col h-full">
          {/* Logo Brand Header */}
          <div className="flex items-center justify-between mb-8 px-2">
            <AnimatePresence mode="wait">
              {!isCollapsed && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex items-center gap-2"
                >
                  <div className="bg-gradient-to-tr from-indigo-500 to-violet-600 p-1.5 rounded-lg text-white shadow-neon-indigo">
                    <Zap className="w-5 h-5" />
                  </div>
                  <span className="font-display font-bold text-lg bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                    PlacementPro AI
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {isCollapsed && (
              <div className="mx-auto bg-gradient-to-tr from-indigo-500 to-violet-600 p-2 rounded-lg text-white shadow-neon-indigo">
                <Zap className="w-5 h-5" />
              </div>
            )}

            <button 
              id="sidebar-collapse-toggle"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="text-zinc-500 hover:text-white p-1 rounded-md hover:bg-white/5 transition-colors hidden md:block"
              title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 flex-1">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  id={`nav-link-${item.id}`}
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3.5 px-3 py-3 rounded-xl text-sm font-medium transition-all relative group cursor-pointer ${
                    isActive 
                      ? "text-white bg-white/5 border border-white/10 shadow-glass-inset" 
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.02]"
                  }`}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="activeGlow" 
                      className="absolute left-0 w-[4px] h-3/5 bg-gradient-to-b from-indigo-400 to-indigo-600 rounded-r"
                    />
                  )}
                  <IconComponent className={`w-5 h-5 shrink-0 ${isActive ? "text-indigo-400" : "text-zinc-500 group-hover:text-zinc-400"}`} />
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="truncate"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Recruiter / Sandbox Settings Controls */}
          <div className="border-t border-white/5 pt-4 mt-auto">
            <button
              id="reset-sandbox-metrics"
              onClick={onResetStats}
              title="Reset Stats"
              className="w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-xs font-mono text-zinc-500 hover:text-amber-400 hover:bg-white/[0.02] transition-all cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 shrink-0 ${isLoadingStats ? "animate-spin text-amber-500" : ""}`} />
              {!isCollapsed && <span>Reset Gamified Stats</span>}
            </button>
          </div>
        </div>
      </motion.aside>

      {/* MOBILE HEADER (Sticky Top on Small screens) */}
      <header className="glass-panel py-3 px-4 flex items-center justify-between border-b border-white/5 md:hidden sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-indigo-400" />
          <span className="font-display font-semibold text-sm">PlacementPro AI</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 px-2 py-0.5 rounded-full text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 fill-amber-500" />
            <span>{stats.currentStreak}</span>
          </div>
          <div className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-2.5 py-0.5 rounded bg-zinc-900 text-xs font-bold">
            LVL {stats.level}
          </div>
        </div>
      </header>

      {/* 2. THE CORE WORKSPACE BODY & PERSISTENT HEADER */}
      <main className="flex-1 flex flex-col min-w-0 h-[100vh] md:overflow-y-auto">
        
        {/* PERSISTENT GLOBAL HEADER */}
        <header id="global-dashboard-header" className="glass-panel border-b border-white/5 py-4 px-6 md:px-8 hidden md:flex items-center justify-between sticky top-0 z-20 shrink-0">
          <div>
            <h1 className="font-display font-medium text-zinc-400 text-xs tracking-wider uppercase">
              Student Career Intelligence Ecosystem
            </h1>
            <p className="text-zinc-200 text-sm font-semibold mt-0.5 capitalize flex items-center gap-2">
              <span>{stats.branch}</span>
              <span className="text-zinc-600">•</span>
              <span className="text-indigo-400 text-xs">GPA {stats.gpa}</span>
            </p>
          </div>

          {/* Gamified telemetry panels */}
          <div className="flex items-center gap-6">
            
            {/* Daily streak indicator with custom dynamic flame animations */}
            <div id="streak-indicator-container" className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/15 text-amber-400 cursor-pointer transition-colors" title="Your Daily Practice Streak">
              <Flame className="w-5 h-5 fill-amber-500 stroke-amber-500 animate-pulse" />
              <div className="text-left leading-none">
                <div className="text-xs text-amber-500/70 font-medium">Daily Streak</div>
                <div className="text-sm font-bold font-mono">{stats.currentStreak} days</div>
              </div>
            </div>

            {/* Level & XP Experience Bar */}
            <div id="level-xp-progress-bar" className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-xs text-zinc-400 font-medium">Level <span className="text-indigo-400 font-bold">{stats.level}</span></div>
                <div className="text-xs font-mono text-zinc-500 font-semibold">{stats.xp} Total XP</div>
              </div>
              <div className="w-28 flex flex-col justify-center">
                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${xpProgressPercent}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                    title={`${xpInCurrentLevel}/400 XP to Level ${stats.level + 1}`}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-zinc-500 mt-1 font-mono">
                  <span>{xpInCurrentLevel}/400 XP</span>
                </div>
              </div>
            </div>

          </div>
        </header>

        {/* MOBILE NAVIGATION BAR (Sticky bottom for handheld layouts) */}
        <nav className="glass-panel border-t border-white/5 py-2 px-2 md:hidden flex justify-around sticky bottom-0 z-40 bg-black/90">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center gap-1 p-1 rounded-lg text-[10px] font-medium grow ${
                  isActive ? "text-indigo-400" : "text-zinc-500"
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span className="scale-90">{item.label.split(" ")[0]}</span>
              </button>
            );
          })}
        </nav>

        {/* 3. DYNAMIC PAGES SLOT WITH FRAMER MOTION TRANSITIONS */}
        <div className="flex-1 p-4 md:p-8 space-y-8 overflow-y-auto max-w-7xl w-full mx-auto pb-24 md:pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>

      </main>
    </div>
  );
}
