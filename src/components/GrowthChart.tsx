import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";
import { TrendingUp, Milestone, Trophy } from "lucide-react";

interface XPPoint {
  date: string;
  xp: number;
}

interface GrowthChartProps {
  history?: XPPoint[];
  currentXP: number;
  level: number;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-950/90 border border-white/10 p-3 rounded-xl shadow-2xl backdrop-blur-md">
        <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
          Checkpoint: {payload[0].payload.date}
        </p>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
          <p className="text-sm font-display font-extrabold text-white">
            {payload[0].value} <span className="text-xs font-mono text-zinc-400">XP</span>
          </p>
        </div>
      </div>
    );
  }
  return null;
};

export default function GrowthChart({ history, currentXP, level }: GrowthChartProps) {
  // Fallback history data if none provided
  const chartData = history && history.length > 0 ? history : [
    { date: "Day 1", xp: 120 },
    { date: "Day 5", xp: 350 },
    { date: "Day 10", xp: 680 },
    { date: "Day 15", xp: 920 },
    { date: "Day 20", xp: 1200 },
    { date: "Today", xp: currentXP }
  ];

  // Calculate some analytics
  const startXP = chartData[0]?.xp || 0;
  const xpGrowth = Math.max(0, currentXP - startXP);
  const nextTarget = level * 400;
  const progressPercent = Math.min(100, Math.floor((currentXP / nextTarget) * 100));

  return (
    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col gap-6" id="growth-chart-container">
      {/* Dynamic Background Blur Accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
        <div className="space-y-1">
          <h3 className="text-sm font-display font-extrabold text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-400" />
            SDE Progress Career Growth Chart
          </h3>
          <p className="text-xs text-zinc-400">
            Real-time visual tracking of your cumulative Experience Points (XP) across engineering milestones.
          </p>
        </div>

        {/* Mini stats badges inside chart panel */}
        <div className="flex flex-wrap gap-2">
          <div className="px-3 py-1.5 bg-zinc-900/80 border border-white/5 rounded-xl flex items-center gap-1.5">
            <Milestone className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-[10px] text-zinc-400 font-mono uppercase">Net Gain:</span>
            <span className="text-xs text-emerald-400 font-mono font-bold">+{xpGrowth} XP</span>
          </div>
          <div className="px-3 py-1.5 bg-zinc-900/80 border border-white/5 rounded-xl flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[10px] text-zinc-400 font-mono uppercase">Target Level {level + 1}:</span>
            <span className="text-xs text-zinc-300 font-mono font-bold">{progressPercent}%</span>
          </div>
        </div>
      </div>

      {/* Main Recharts Area */}
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#1f1f23" 
              vertical={false}
            />
            <XAxis 
              dataKey="date" 
              stroke="#52525b"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              padding={{ left: 10, right: 10 }}
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
            />
            <YAxis 
              stroke="#52525b"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `${val} XP`}
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="xp"
              stroke="#818cf8"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorXp)"
              activeDot={{ r: 6, stroke: '#4f46e5', strokeWidth: 1 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Insight Box */}
      <div className="bg-zinc-950/60 p-3 rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-center sm:text-left">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
          💡 PRO TIP: Submit optimized algorithms or complete Mock Interviews to see exponential spikes.
        </span>
        <div className="flex items-center gap-1.5 self-center">
          <span className="text-[10px] font-mono text-indigo-400">CURRENT STANDING:</span>
          <span className="text-xs font-mono font-black text-white">{currentXP} XP</span>
        </div>
      </div>
    </div>
  );
}
