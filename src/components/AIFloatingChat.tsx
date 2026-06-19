import React, { useState, useEffect, useRef } from "react";
import { 
  MessageSquare, Bot, User, Send, X, BotIcon, Sparkles, Copy, Check
} from "lucide-react";

interface Message {
  role: "user" | "model";
  content: string;
  timestamp: string;
}

interface AIFloatingChatProps {
  activeTab: string;
}

export default function AIFloatingChat({ activeTab }: AIFloatingChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatFeedRef = useRef<HTMLDivElement>(null);

  // Initialize messages
  useEffect(() => {
    setMessages([
      {
        role: "model",
        content: "### PlacementPro Assistant ⚡\n\nHow can I help you prepare today? Ask me about coding logic, mock interviews, or resume fixes!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  // Scroll to bottom of chat feed container
  useEffect(() => {
    if (isOpen && chatFeedRef.current) {
      chatFeedRef.current.scrollTo({
        top: chatFeedRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, isLoading, isOpen]);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Parsing code and text for widget layout
  const formatMessageText = (text: string) => {
    if (!text) return "";
    const segments = text.split(/(```[\s\S]*?```)/g);
    
    return segments.map((seg, i) => {
      if (seg.startsWith("```")) {
        const lines = seg.split("\n");
        const language = lines[0].replace("```", "").trim() || "code";
        const code = lines.slice(1, -1).join("\n");
        const blockId = `widget-${i}-${language}`;

        return (
          <div key={i} className="my-2 border border-white/[0.08] rounded-xl overflow-hidden font-mono text-[10px] shadow-md max-w-full">
            <div className="bg-[#0b0f19] px-3 py-1.5 border-b border-white/[0.06] text-gray-400 flex justify-between items-center uppercase font-bold tracking-wider">
              <span>{language}</span>
              <button 
                onClick={() => handleCopyCode(code, blockId)}
                className="hover:text-white transition-colors cursor-pointer flex items-center gap-1"
              >
                {copiedId === blockId ? <span className="text-emerald-400">Copied!</span> : <span>Copy</span>}
              </button>
            </div>
            <pre className="p-3 bg-[#050811] text-cyan-400 overflow-x-auto whitespace-pre-wrap leading-relaxed select-text">{code}</pre>
          </div>
        );
      } else {
        const paragraphs = seg.split("\n\n");
        return paragraphs.map((para, pIdx) => {
          let renderedHTML = para;
          renderedHTML = renderedHTML.replace(/\*\*(.*?)\*\*/g, "<strong class='text-white font-black'>$1</strong>");
          renderedHTML = renderedHTML.replace(/`(.*?)`/g, "<code class='bg-white/[0.07] text-[#22d3ee] px-1 py-0.5 rounded font-mono text-[11px] border border-white/[0.05]'>$1</code>");
          
          if (para.trim().startsWith("- ") || para.trim().startsWith("* ")) {
            const listItems = para.split(/\n[-*] /);
            return (
              <ul key={`${i}-${pIdx}`} className="list-disc pl-5 my-2 space-y-1 text-gray-300 text-[11px]">
                {listItems.map((item, itemIdx) => {
                  const cleanedItem = item.replace(/^[-*] /, "").trim();
                  if (!cleanedItem) return null;
                  let itemHtml = cleanedItem;
                  itemHtml = itemHtml.replace(/\*\*(.*?)\*\*/g, "<strong class='text-white font-black'>$1</strong>");
                  itemHtml = itemHtml.replace(/`(.*?)`/g, "<code class='bg-white/[0.07] text-[#22d3ee] px-1.5 py-0.5 rounded font-mono text-[11px] border border-white/[0.05]'>$1</code>");
                  return <li key={itemIdx} dangerouslySetInnerHTML={{ __html: itemHtml }} />;
                })}
              </ul>
            );
          }

          if (para.trim().startsWith("### ")) {
            return <h4 key={`${i}-${pIdx}`} className="text-xs font-black text-white mt-3 mb-1 uppercase tracking-wide">{para.replace("### ", "").trim()}</h4>;
          }

          return (
            <p 
              key={`${i}-${pIdx}`} 
              className="leading-relaxed text-gray-300 text-[11px] my-1.5"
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
    setMessages(updatedHistory);
    setInputValue("");
    setIsLoading(true);

    const activeProblemSaved = localStorage.getItem("placementpro_active_problem");
    const draftCodeSaved = localStorage.getItem("placementpro_current_code");

    let contextObj: any = { tab: activeTab };
    if (activeTab === "coding") {
      try {
        if (activeProblemSaved) contextObj.problem = JSON.parse(activeProblemSaved);
        if (draftCodeSaved) contextObj.code = draftCodeSaved;
      } catch (e) {
        console.error("Error setting widget coding context:", e);
      }
    }

    try {
      const res = await fetch("/api/chatbot/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: updatedHistory.slice(-6),
          context: contextObj
        })
      });

      if (!res.ok) {
        throw new Error("Query response error: " + res.statusText);
      }

      const data = await res.json();
      const modelMsg: Message = {
        role: "model",
        content: data.response || "No response received.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages([...updatedHistory, modelMsg]);

    } catch (err: any) {
      console.error("Floating chatbot query failed:", err);
      const errorMsg: Message = {
        role: "model",
        content: `❌ **Failed to resolve database query:** ${err.message || "Unknown error"}. Check server logs.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...updatedHistory, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Context-aware query suggestions
  const getSuggestions = () => {
    switch (activeTab) {
      case "coding":
        return ["Explain Two Sum optimal hashing logic", "Show Binary Search pointers guide", "DSA Space Complexity checklist"];
      case "resume":
        return ["Google X-Y-Z formula sample", "Resume keywords list", "Layout formatting rules"];
      case "interviews":
        return ["PostgreSQL MVCC explanation", "Explain transaction isolation levels", "Behavioral interview prep tips"];
      case "aptitude":
        return ["Logical sequence codes", "Time and work combined rate formulas", "Aptitude math tricks"];
      default:
        return ["Tier-1 mock test strategy", "Placement preparation guide", "CS fundamentals questions"];
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Floating Chat Window Panel */}
      {isOpen && (
        <div className="w-88 sm:w-96 h-[500px] bg-[#131926] border border-gray-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden mb-4 select-text animate-fade-in duration-200">
          {/* Header */}
          <div className="px-4.5 py-3 border-b border-gray-800 bg-[#0B0F17]/50 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="h-6.5 w-6.5 rounded-lg bg-gradient-to-br from-[#6D28D9] to-[#22D3EE] flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-xs font-black text-gray-200 uppercase tracking-wide">Doubt Assistant</h3>
                {activeTab === "coding" && (
                  <p className="text-[8.5px] font-bold text-cyan-400 tracking-wider uppercase">Context: Coding Workspace</p>
                )}
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-[#1C2538] rounded text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={chatFeedRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#0B0F17]/10 select-text">
            {messages.map((msg, index) => {
              const isModel = msg.role === "model";
              return (
                <div key={index} className={`flex gap-2.5 items-start ${isModel ? "" : "flex-row-reverse"}`}>
                  <div className={`h-6.5 w-6.5 rounded-lg shrink-0 flex items-center justify-center text-[10px] border ${
                    isModel 
                      ? "bg-[#131926] border-[#3B82F6]/30 text-[#3B82F6]" 
                      : "bg-gradient-to-tr from-[#6D28D9] to-[#22D3EE] text-white border-white/[0.04]"
                  }`}>
                    {isModel ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                  </div>
                  <div className={`flex flex-col max-w-[80%] ${isModel ? "items-start" : "items-end"}`}>
                    <div className={`p-3.5 rounded-xl border text-[11px] leading-relaxed select-text ${
                      isModel 
                        ? "bg-white/[0.015] border-white/[0.05] text-gray-200 rounded-tl-sm select-text" 
                        : "bg-blue-600/10 border-blue-500/30 text-gray-100 rounded-tr-sm"
                    }`}>
                      {isModel ? formatMessageText(msg.content) : <p className="whitespace-pre-wrap select-text">{msg.content}</p>}
                    </div>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex gap-2.5 items-start">
                <div className="h-6.5 w-6.5 rounded-lg bg-[#131926] border border-[#3B82F6]/20 text-[#3B82F6] flex items-center justify-center animate-pulse">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white/[0.01] border border-white/[0.04] px-3.5 py-3 rounded-xl rounded-tl-sm flex items-center gap-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="p-3 bg-[#0B0F17]/30 border-t border-gray-800/60 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5">
            {getSuggestions().map((suggestion, sIdx) => (
              <button
                key={sIdx}
                onClick={() => handleSendMessage(suggestion)}
                disabled={isLoading}
                className="px-2.5 py-1 bg-[#1C2538]/30 hover:bg-[#1C2538]/60 border border-white/[0.04] text-[9.5px] font-bold text-gray-400 hover:text-white rounded-full transition-all shrink-0 cursor-pointer disabled:opacity-50"
              >
                {suggestion}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-[#0b0f17]/40 border-t border-gray-800 flex gap-2 items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSendMessage(inputValue);
              }}
              disabled={isLoading}
              placeholder="Ask a quick technical doubt..."
              className="flex-1 bg-[#050811]/60 text-[11px] font-semibold text-gray-200 border border-gray-800 focus:border-blue-500 focus:outline-none rounded-xl px-3.5 py-2.5 placeholder-gray-500 disabled:opacity-60"
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim() || isLoading}
              className="p-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl transition-all shadow-md cursor-pointer disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Badge Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-13 w-13 rounded-full bg-gradient-to-br from-[#6D28D9] via-[#3B82F6] to-[#06B6D4] flex items-center justify-center shadow-lg shadow-[#3B82F6]/30 text-white hover:scale-105 active:scale-95 transition-all cursor-pointer glow-indigo"
        title="Ask placement AI doubts"
      >
        <MessageSquare className="w-5.5 h-5.5 text-white" />
      </button>
    </div>
  );
}
