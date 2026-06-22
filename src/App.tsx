import React, { useState, useEffect } from "react";
import LoginPage from "./components/LoginPage";
import StatsDashboard from "./components/StatsDashboard";
import CareerPathTimeline from "./components/CareerPathTimeline";
import ResumeAnalyzer from "./components/ResumeAnalyzer";
import CodingWorkspace from "./components/CodingWorkspace";
import AptitudePractice from "./components/AptitudePractice";
import MockInterviews from "./components/MockInterviews";
import JobDrivesView from "./components/JobDrivesView";
import AIDoubtAssistant from "./components/AIDoubtAssistant";
import AIFloatingChat from "./components/AIFloatingChat";
import { User, LayoutDashboard, Map, FileText, Code2, GraduationCap, MessageSquareCode, Briefcase, LogOut } from "lucide-react";
import { StudentStats } from "./types";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if there is a local session first
    const savedUser = localStorage.getItem("placementpro_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
      setActiveTab("dashboard");
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setIsAuthenticated(true);
        setActiveTab("dashboard");
      } else {
        if (!localStorage.getItem("placementpro_user")) {
          setUser(null);
          setIsAuthenticated(false);
        }
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const [stats, setStats] = useState<StudentStats>({
    xp: 1450,
    level: 4,
    currentStreak: 5,
    highestStreak: 12,
    rank: "Top 5%",
    branch: "Computer Science & Engineering",
    gpa: 8.9,
    problemsSolved: 0,
    atsScore: 0,
    mockInterviewsCompleted: 0,
    aptitudeScore: 0,
    jobApplicationsSent: 0,
    xpHistory: [
      { date: "Day 1", xp: 120 },
      { date: "Day 5", xp: 350 },
      { date: "Day 10", xp: 680 },
      { date: "Day 15", xp: 920 },
      { date: "Day 20", xp: 1200 },
      { date: "Today", xp: 1450 }
    ]
  });

  const handleAddXP = (xpGained: number) => {
    setStats((prev) => {
      const newXP = prev.xp + xpGained;
      const newLevel = Math.floor(newXP / 400) + 1;
      const updatedHistory = prev.xpHistory ? prev.xpHistory.map((h) => {
        if (h.date === "Today") {
          return { ...h, xp: newXP };
        }
        return h;
      }) : [
        { date: "Day 1", xp: Math.max(0, newXP - 1000) },
        { date: "Day 5", xp: Math.max(0, newXP - 800) },
        { date: "Day 10", xp: Math.max(0, newXP - 500) },
        { date: "Day 15", xp: Math.max(0, newXP - 300) },
        { date: "Day 20", xp: Math.max(0, newXP - 105) },
        { date: "Today", xp: newXP }
      ];
      return {
        ...prev,
        xp: newXP,
        level: newLevel,
        xpHistory: updatedHistory
      };
    });
  };

  const handleIncrementStreak = () => {
    setStats((prev) => {
      const newStreak = prev.currentStreak + 1;
      const newHighest = Math.max(prev.highestStreak, newStreak);
      return {
        ...prev,
        currentStreak: newStreak,
        highestStreak: newHighest
      };
    });
  };

  const handleSolveProblem = () => {
    setStats((prev) => ({
      ...prev,
      problemsSolved: (prev.problemsSolved ?? 0) + 1
    }));
  };

  const handleUpdateATS = (score: number) => {
    setStats((prev) => ({
      ...prev,
      atsScore: score
    }));
  };

  const handleCompleteInterview = () => {
    setStats((prev) => ({
      ...prev,
      mockInterviewsCompleted: (prev.mockInterviewsCompleted ?? 0) + 1
    }));
  };

  const handleCompleteAptitudeQuiz = (score: number) => {
    setStats((prev) => ({
      ...prev,
      aptitudeScore: score
    }));
  };

  const handleApplyJobClick = () => {
    setStats((prev) => ({
      ...prev,
      jobApplicationsSent: (prev.jobApplicationsSent ?? 0) + 1
    }));
  };

  // Handle post-login routing
  const handleLoginSuccess = (localUser?: any) => {
    if (localUser) {
      localStorage.setItem("placementpro_user", JSON.stringify(localUser));
      setUser(localUser);
      setIsAuthenticated(true);
      setActiveTab("dashboard");
    }
  };

  const handleSignOut = async () => {
    localStorage.removeItem("placementpro_user");
    await signOut(auth);
    setUser(null);
    setIsAuthenticated(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050816] text-gray-100 flex items-center justify-center relative overflow-hidden font-sans">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-[#6D28D9]/15 via-[#3B82F6]/5 to-transparent rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-[-15%] right-[-5%] w-[600px] h-[600px] bg-gradient-to-tr from-[#06B6D4]/10 via-[#8B5CF6]/5 to-transparent rounded-full blur-[140px] pointer-events-none" />
        <div className="flex flex-col items-center gap-4 relative z-10">
          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#6D28D9] via-[#3B82F6] to-[#06B6D4] flex items-center justify-center shadow-lg shadow-[#3B82F6]/20 animate-bounce">
            <span className="text-white font-bold text-lg">⚡</span>
          </div>
          <span className="text-xs font-bold text-gray-400 tracking-widest uppercase animate-pulse">Initializing Security Node...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "careerpath", label: "Career Roadmap", icon: <Map className="w-4 h-4" /> },
    { id: "resume", label: "Resume ATS Analyzer", icon: <FileText className="w-4 h-4" /> },
    { id: "coding", label: "Coding Workspace", icon: <Code2 className="w-4 h-4" /> },
    { id: "aptitude", label: "Aptitude Quiz", icon: <GraduationCap className="w-4 h-4" /> },
    { id: "interviews", label: "AI Mock Interviews", icon: <MessageSquareCode className="w-4 h-4" /> },
    { id: "doubts", label: "AI Doubt Assistant", icon: <MessageSquareCode className="w-4.5 h-4.5" /> },
    { id: "jobs", label: "Job Drives", icon: <Briefcase className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-gray-100 flex relative overflow-hidden font-sans select-none">
      {/* Aurora Ambient Lighting Layers */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-[#6D28D9]/15 via-[#3B82F6]/5 to-transparent rounded-full blur-[130px] pointer-events-none animate-aurora" />
      <div className="absolute bottom-[-15%] right-[-5%] w-[600px] h-[600px] bg-gradient-to-tr from-[#06B6D4]/10 via-[#8B5CF6]/5 to-transparent rounded-full blur-[140px] pointer-events-none animate-aurora" />

      {/* Floating Sidebar Panel */}
      <aside className="w-68 bg-white/[0.02] backdrop-blur-xl border-r border-white/[0.08] p-6 flex flex-col justify-between z-20">
        <div>
          {/* Brand Header Logo */}
          <div className="flex items-center gap-3 mb-10 px-2 group cursor-pointer" onClick={() => setActiveTab("dashboard")}>
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#6D28D9] via-[#3B82F6] to-[#06B6D4] flex items-center justify-center shadow-lg shadow-[#3B82F6]/20 group-hover:rotate-6 transition-transform duration-300">
              <span className="text-white font-bold text-base">⚡</span>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE] tracking-wider text-base leading-none">
                PLACEMENTPRO AI
              </span>
              <span className="text-[9px] text-[#22D3EE] tracking-widest uppercase font-black mt-1">

              </span>
            </div>
          </div>

          {/* Navigation Links Grid */}
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 group relative overflow-hidden cursor-pointer ${isActive
                      ? "text-white bg-white/[0.06] border border-white/[0.12]"
                      : "text-gray-400 hover:text-gray-200 hover:bg-white/[0.03]"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`${isActive ? "text-[#22D3EE]" : "text-gray-400 group-hover:text-gray-200"}`}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  <span className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] transition-all duration-300 ${isActive ? "opacity-100 scale-110 shadow-[0_0_8px_#22D3EE]" : "opacity-0 scale-50"
                    }`} />
                </button>
              );
            })}
          </nav>
        </div>

        {/* User System Workspace Account Footer */}
        <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between bg-white/[0.01] p-2.5 rounded-xl border border-white/[0.04]">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("dashboard")}>
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#6D28D9] to-[#22D3EE] p-[1.5px] shadow-md">
              <div className="h-full w-full bg-[#050816] rounded-full flex items-center justify-center text-[10px] font-black text-[#22D3EE] uppercase">
                {(user?.displayName || user?.email || "ST").substring(0, 2)}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-gray-200 truncate" title={user?.email || "Student"}>
                {user?.displayName || user?.email?.split("@")[0] || "Student"}
              </p>
              <p className="text-[9px] font-bold text-cyan-400 uppercase tracking-wider mt-0.5">Level {stats.level} Node</p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-white/[0.04] transition-all cursor-pointer"
            title="Log Out"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Dynamic View Router Window */}
      <main className="flex-1 p-8 overflow-y-auto max-h-screen z-10 bg-gradient-to-b from-transparent via-[#050816]/40 to-[#050816]">
        <div className="max-w-6xl mx-auto">
          {activeTab === "dashboard" && (
            <StatsDashboard
              stats={stats}
              onViewCoding={() => setActiveTab("coding")}
              onViewCareerPath={() => setActiveTab("careerpath")}
            />
          )}
          {activeTab === "careerpath" && <CareerPathTimeline />}
          {activeTab === "resume" && <ResumeAnalyzer onUpdateATS={handleUpdateATS} />}
          {activeTab === "coding" && (
            <CodingWorkspace
              onAddXP={handleAddXP}
              onIncrementStreak={handleIncrementStreak}
              onSolveProblem={handleSolveProblem}
            />
          )}
          {activeTab === "aptitude" && (
            <AptitudePractice
              onAddXP={handleAddXP}
              onCompleteQuiz={handleCompleteAptitudeQuiz}
            />
          )}
          {activeTab === "interviews" && (
            <MockInterviews
              onAddXP={handleAddXP}
              onCompleteInterview={handleCompleteInterview}
            />
          )}
          {activeTab === "jobs" && <JobDrivesView onApplyJob={handleApplyJobClick} />}
          {activeTab === "doubts" && <AIDoubtAssistant />}
        </div>
      </main>
      <AIFloatingChat activeTab={activeTab} />
    </div>
  );
}