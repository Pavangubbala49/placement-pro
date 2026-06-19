import React, { useState, useEffect, useRef } from "react";
import { 
  MessageSquare, Bot, User, Send, Trash2, Sparkles, 
  BookOpen, FileText, Code2, GraduationCap, Briefcase, HelpCircle, Copy, Check
} from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
  timestamp: string;
}

export default function AIDoubtAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [activeCategory, setActiveCategory] = useState<"coding" | "resume" | "interview" | "aptitude" | "general">("general");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatFeedRef = useRef<HTMLDivElement>(null);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("placementpro_chatbot_history");
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse chatbot history:", e);
      }
    } else {
      // Default initial welcome message
      setMessages([
        {
          role: "model",
          content: "### Welcome to PlacementPro AI Doubt Assistant! ⚡\n\nI am your corporate career preparation mentor. You can ask me technical questions, seek debugging tips, clarify aptitude logics, or refine your resume bullets. Choose a category below or ask anything!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, []);

  // Save history to localStorage
  const saveHistory = (newMessages: Message[]) => {
    setMessages(newMessages);
    localStorage.setItem("placementpro_chatbot_history", JSON.stringify(newMessages));
  };

  // Scroll to bottom of chat feed container
  useEffect(() => {
    if (chatFeedRef.current) {
      chatFeedRef.current.scrollTo({
        top: chatFeedRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, isLoading]);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Simple, robust custom Markdown formatter for visual consistency in the sandbox
  const formatMessageText = (text: string) => {
    if (!text) return "";
    const segments = text.split(/(```[\s\S]*?```)/g);
    
    return segments.map((seg, i) => {
      if (seg.startsWith("```")) {
        // Code Block segment
        const lines = seg.split("\n");
        const language = lines[0].replace("```", "").trim() || "javascript";
        const code = lines.slice(1, -1).join("\n");
        const blockId = `${i}-${language}`;

        return (
          <div key={i} className="my-4 border border-white/[0.08] rounded-xl overflow-hidden font-mono text-xs shadow-xl max-w-full">
            <div className="bg-[#0b0f19] px-4 py-2.5 border-b border-white/[0.06] text-gray-400 flex justify-between items-center text-[10px] uppercase font-black tracking-wider">
              <span>{language}</span>
              <button 
                onClick={() => handleCopyCode(code, blockId)}
                className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 font-bold uppercase tracking-wider"
              >
                {copiedId === blockId ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy Code
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 bg-[#050811] text-cyan-400 overflow-x-auto whitespace-pre-wrap sm:whitespace-pre leading-relaxed select-text">{code}</pre>
          </div>
        );
      } else {
        // Standard text segment formatting
        const paragraphs = seg.split("\n\n");
        return paragraphs.map((para, pIdx) => {
          let renderedHTML = para;
          
          // Replace inline bold **text**
          renderedHTML = renderedHTML.replace(/\*\*(.*?)\*\*/g, "<strong class='text-white font-black'>$1</strong>");
          
          // Replace inline code `code`
          renderedHTML = renderedHTML.replace(/`(.*?)`/g, "<code class='bg-white/[0.07] text-[#22d3ee] px-1.5 py-0.5 rounded font-mono text-xs border border-white/[0.05]'>$1</code>");
          
          // Render bullet list items if paragraph starts with list characters
          if (para.trim().startsWith("- ") || para.trim().startsWith("* ")) {
            const listItems = para.split(/\n[-*] /);
            return (
              <ul key={`${i}-${pIdx}`} className="list-disc pl-6 my-3 space-y-1.5 text-gray-300 text-xs">
                {listItems.map((item, itemIdx) => {
                  const cleanedItem = item.replace(/^[-*] /, "").trim();
                  if (!cleanedItem) return null;
                  
                  let itemHtml = cleanedItem;
                  itemHtml = itemHtml.replace(/\*\*(.*?)\*\*/g, "<strong class='text-white font-black'>$1</strong>");
                  itemHtml = itemHtml.replace(/`(.*?)`/g, "<code class='bg-white/[0.07] text-[#22d3ee] px-1.5 py-0.5 rounded font-mono text-xs border border-white/[0.05]'>$1</code>");
                  
                  return <li key={itemIdx} dangerouslySetInnerHTML={{ __html: itemHtml }} />;
                })}
              </ul>
            );
          }

          // Handle numbered lists or simple title headers
          if (para.trim().startsWith("### ")) {
            const headingText = para.replace("### ", "").trim();
            return <h4 key={`${i}-${pIdx}`} className="text-sm font-black text-white mt-4 mb-2 tracking-wide uppercase">{headingText}</h4>;
          }
          if (para.trim().startsWith("## ")) {
            const headingText = para.replace("## ", "").trim();
            return <h3 key={`${i}-${pIdx}`} className="text-base font-black text-white mt-5 mb-2.5 tracking-wide">{headingText}</h3>;
          }

          return (
            <p 
              key={`${i}-${pIdx}`} 
              className="leading-relaxed text-gray-300 text-xs my-2.5"
              dangerouslySetInnerHTML={{ __html: renderedHTML }}
            />
          );
        });
      }
    });
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedHistory = [...messages, userMsg];
    saveHistory(updatedHistory);
    setInputValue("");
    setIsLoading(true);

    // Fetch workspace context details saved in localStorage
    const activeProblemSaved = localStorage.getItem("placementpro_active_problem");
    const draftCodeSaved = localStorage.getItem("placementpro_current_code");

    let contextObj: any = { tab: activeCategory };
    if (activeCategory === "coding") {
      try {
        if (activeProblemSaved) contextObj.problem = JSON.parse(activeProblemSaved);
        if (draftCodeSaved) contextObj.code = draftCodeSaved;
      } catch (e) {
        console.error("Error formatting shared workspace context:", e);
      }
    }

    try {
      const res = await fetch("/api/chatbot/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: updatedHistory.slice(-8), // Send last 8 messages for conversational context
          context: contextObj
        })
      });

      if (!res.ok) {
        throw new Error("Server responded with error: " + res.statusText);
      }

      const data = await res.json();
      const modelMsg: Message = {
        role: "model",
        content: data.response || "No response received.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      saveHistory([...updatedHistory, modelMsg]);

    } catch (err: any) {
      console.error("Chatbot query failed:", err);
      const errorMsg: Message = {
        role: "model",
        content: `❌ **Failed to resolve database query:** ${err.message || "Unknown communication failure"}. Please confirm if the placement server is currently active.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      saveHistory([...updatedHistory, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your conversation history?")) {
      const initial: Message[] = [
        {
          role: "model",
          content: "### History Cleared ⚡\n\nStarting a new session. Choose a category below or ask any career doubts!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
      saveHistory(initial);
    }
  };

  const categoryConfigs = {
    general: {
      label: "General Doubt",
      icon: <Sparkles className="w-3.5 h-3.5" />,
      suggestions: [
        "How do I prepare for a Tier-1 tech company backend role?",
        "What concepts in Operating Systems are most asked in interviews?",
        "Explain DBMS transaction levels in simple terms"
      ],
      color: "border-blue-500/20 text-blue-400 bg-blue-500/5 hover:bg-blue-500/10"
    },
    coding: {
      label: "Coding & DSA",
      icon: <Code2 className="w-3.5 h-3.5" />,
      suggestions: [
        "Explain the optimal Hash Map approach to Two Sum",
        "What is the time complexity of Binary Search and why?",
        "How do I solve the Climbing Stairs dynamic programming problem?"
      ],
      color: "border-purple-500/20 text-purple-400 bg-purple-500/5 hover:bg-purple-500/10"
    },
    resume: {
      label: "Resume ATS",
      icon: <FileText className="w-3.5 h-3.5" />,
      suggestions: [
        "Show me how to format resume bullets using the Google X-Y-Z formula",
        "What are the best keywords to bypass an automated ATS parser?",
        "Should I use single or double columns for an engineering resume?"
      ],
      color: "border-emerald-500/20 text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10"
    },
    interview: {
      label: "Mock Interview",
      icon: <HelpCircle className="w-3.5 h-3.5" />,
      suggestions: [
        "How does MVCC prevent read/write locks in PostgreSQL?",
        "What is the difference between Read Committed and Repeatable Read?",
        "How do I answer behavioral questions using the STAR framework?"
      ],
      color: "border-orange-500/20 text-orange-400 bg-orange-500/5 hover:bg-orange-500/10"
    },
    aptitude: {
      label: "Aptitude Quiz",
      icon: <GraduationCap className="w-3.5 h-3.5" />,
      suggestions: [
        "Explain logical series patterns (like jumping index codes)",
        "Give me shortcuts to calculate Time, Speed, and Train crossing math",
        "Explain the Permutation vowel clustering formula (e.g. word 'LEADING')"
      ],
      color: "border-cyan-500/20 text-cyan-400 bg-cyan-500/5 hover:bg-cyan-500/10"
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-5xl mx-auto pb-12 select-text">
      
      {/* LEFT PANEL: CATEGORIES & SUGGESTED CHIPS */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Assistant Profile Header */}
        <div className="bg-[#131926] border border-gray-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center gap-3.5">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#6D28D9] via-[#3B82F6] to-[#06B6D4] flex items-center justify-center shadow-lg shadow-[#3B82F6]/20">
              <Bot className="w-5.5 h-5.5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-black text-white tracking-wide">Doubt Assistant Node</h2>
              <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest mt-0.5">Gemini 3.5 AI Enabled</p>
            </div>
          </div>
          <p className="text-[11px] text-gray-400 leading-relaxed">
            Clear your preparation doubts dynamically. I scan your active workspace context to provide optimized feedback immediately.
          </p>
          <div className="pt-2 border-t border-gray-800 flex justify-between items-center">
            <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">Doubts Cleared = +15 XP</span>
            <button 
              onClick={handleClearHistory}
              className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-white/[0.04] transition-all cursor-pointer flex items-center gap-1 text-[10px] font-bold uppercase"
              title="Reset conversation state"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear History
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="bg-[#131926] border border-gray-800 rounded-2xl p-4 shadow-xl">
          <h3 className="text-[10px] font-black uppercase tracking-wider text-gray-500 mb-3 px-1">Doubt Subsections</h3>
          <div className="space-y-1.5">
            {(Object.keys(categoryConfigs) as Array<keyof typeof categoryConfigs>).map((key) => {
              const config = categoryConfigs[key];
              const isActive = activeCategory === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  className={`w-full flex items-center gap-3 px-4.5 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive 
                      ? "bg-white/[0.05] border border-white/[0.1] text-white shadow-md"
                      : "text-gray-400 hover:text-gray-200 hover:bg-white/[0.02]"
                  }`}
                >
                  <span className={isActive ? "text-cyan-400" : "text-gray-500"}>
                    {config.icon}
                  </span>
                  <span>{config.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Context Panel */}
        <div className="bg-[#131926]/40 border border-white/[0.04] rounded-2xl p-4.5 text-[11px] text-gray-500 space-y-2">
          <div className="font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Active Workspace Telemetry
          </div>
          <p className="leading-relaxed">
            When set to **Coding & DSA**, the Doubt Solver automatically feeds your active challenge details and code draft to Gemini to assist with debugging!
          </p>
        </div>
      </div>

      {/* RIGHT PANEL: CHAT INTERFACE */}
      <div className="lg:col-span-8 flex flex-col h-[650px] bg-[#131926] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl relative">
        
        {/* Chat Window Header */}
        <div className="px-6 py-4.5 border-b border-gray-800 bg-[#0B0F17]/40 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4.5 h-4.5 text-blue-500" />
            <span className="text-xs font-black tracking-wider text-gray-200 uppercase">Interactive Doubt Console</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Node Secure</span>
          </div>
        </div>

        {/* Message Feed Area */}
        <div ref={chatFeedRef} className="flex-1 p-6 overflow-y-auto space-y-5 bg-[#0B0F17]/20 select-text">
          {messages.map((msg, index) => {
            const isModel = msg.role === "model";
            return (
              <div key={index} className={`flex gap-3.5 items-start ${isModel ? "" : "flex-row-reverse"}`}>
                
                {/* Avatar Icon */}
                <div className={`h-8 w-8 rounded-lg shrink-0 flex items-center justify-center shadow border ${
                  isModel 
                    ? "bg-[#131926] border-[#3B82F6]/30 text-[#3B82F6]" 
                    : "bg-gradient-to-tr from-[#6D28D9] to-[#22D3EE] border-white/[0.08] text-white"
                }`}>
                  {isModel ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div className={`flex flex-col max-w-[85%] ${isModel ? "items-start" : "items-end"}`}>
                  <div className={`p-4.5 rounded-2xl border text-xs leading-relaxed shadow-sm ${
                    isModel 
                      ? "bg-white/[0.02] border-white/[0.06] text-gray-200 rounded-tl-sm select-text" 
                      : "bg-blue-600/10 border-blue-500/30 text-gray-100 rounded-tr-sm"
                  }`}>
                    {isModel ? (
                      formatMessageText(msg.content)
                    ) : (
                      <p className="whitespace-pre-wrap select-text">{msg.content}</p>
                    )}
                  </div>
                  <span className="text-[9px] font-semibold text-gray-500 mt-1 px-1">{msg.timestamp}</span>
                </div>
              </div>
            );
          })}

          {/* Typing Loading State Indicator */}
          {isLoading && (
            <div className="flex gap-3.5 items-start">
              <div className="h-8 w-8 rounded-lg bg-[#131926] border border-[#3B82F6]/20 text-[#3B82F6] flex items-center justify-center animate-pulse">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white/[0.015] border border-white/[0.04] p-4.5 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestion Chips Panel */}
        <div className="px-6 py-2.5 bg-[#0B0F17]/30 border-t border-gray-800/60 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2">
          {categoryConfigs[activeCategory].suggestions.map((suggestion, sIdx) => (
            <button
              key={sIdx}
              onClick={() => handleSendMessage(suggestion)}
              disabled={isLoading}
              className="px-3.5 py-1.5 border border-white/[0.06] hover:border-white/[0.12] bg-[#1C2538]/30 hover:bg-[#1C2538]/60 text-gray-300 hover:text-white rounded-full text-[10px] font-bold transition-all shrink-0 cursor-pointer disabled:opacity-50"
            >
              💡 {suggestion}
            </button>
          ))}
        </div>

        {/* Text Input Footer Control */}
        <div className="p-4 bg-[#0b0f17]/50 border-t border-gray-800 flex gap-2.5 items-center">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage(inputValue);
            }}
            disabled={isLoading}
            placeholder={`Ask a doubt about ${categoryConfigs[activeCategory].label}...`}
            className="flex-1 bg-[#050811]/60 text-xs font-semibold text-gray-200 border border-gray-800 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 placeholder-gray-500 transition-colors disabled:opacity-60"
          />
          <button
            onClick={() => handleSendMessage(inputValue)}
            disabled={!inputValue.trim() || isLoading}
            className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-40 disabled:pointer-events-none text-white rounded-xl transition-all shadow-lg hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
