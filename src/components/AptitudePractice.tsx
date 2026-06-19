import React, { useState } from "react";
import { CheckCircle2, XCircle, Trophy, ArrowRight, ArrowLeft, RefreshCw, Award, BookOpen, BarChart3, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// 20 High-Quality Placement Aptitude and Logical Reasoning Questions
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
    options: ["120 metres", "180 metres", "324 metres", "150 metres"],
    correctAnswer: "150 metres",
    explanation: "Speed = 60 * (5/18) m/sec = 50/3 m/sec. Length of train = Speed * Time = (50/3) * 9 = 150 metres."
  },
  {
    id: 2,
    question: "The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is:",
    options: ["15", "16", "18", "25"],
    correctAnswer: "16",
    explanation: "Let CP of each article be 1. CP of x articles = x, SP of x articles = 20. Profit % = ((20 - x) / x) * 100 = 25 -> x = 16."
  },
  {
    id: 3,
    question: "A, B and C can do a piece of work in 20, 30 and 60 days respectively. In how many days can A do the work if he is assisted by B and C on every third day?",
    options: ["12 days", "15 days", "16 days", "18 days"],
    correctAnswer: "15 days",
    explanation: "A's 2 days work = 2/20 = 1/10. (A+B+C)'s 1 day work = 1/20 + 1/30 + 1/60 = 1/10. Work done in 3 days = 1/10 + 1/10 = 1/5. Whole work done in 3 * 5 = 15 days."
  },
  {
    id: 4,
    question: "In how many different ways can the letters of the word 'LEADING' be arranged in such a way that the vowels always come together?",
    options: ["360 ways", "480 ways", "720 ways", "5040 ways"],
    correctAnswer: "720 ways",
    explanation: "The word 'LEADING' has 7 letters: 3 vowels (E, A, I) and 4 consonants (L, D, N, G). Treat the vowels as 1 single letter. Now we arrange 5 letters: 5! = 120. The vowels themselves can be arranged in 3! = 6 ways. Total arrangements = 120 * 6 = 720."
  },
  {
    id: 5,
    question: "If A:B = 2:3, B:C = 4:5, and C:D = 6:7, find the ratio of A:D.",
    options: ["16:35", "8:15", "12:35", "24:35"],
    correctAnswer: "16:35",
    explanation: "A/D = (A/B) * (B/C) * (C/D) = (2/3) * (4/5) * (6/7) = 48/105 = 16/35. Ratio is 16:35."
  },
  {
    id: 6,
    question: "The difference between simple interest and compound interest on a sum of money for 2 years at 10% per annum is $15. Find the principal sum.",
    options: ["$1,200", "$1,500", "$1,800", "$2,000"],
    correctAnswer: "$1,500",
    explanation: "For 2 years, CI - SI = P * (R/100)^2. Plugging in values: 15 = P * (10/100)^2 -> 15 = P * (1/100) -> P = $1,500."
  },
  {
    id: 7,
    question: "Find the unit digit in the product (2467)^153 * (341)^72.",
    options: ["1", "3", "7", "9"],
    correctAnswer: "7",
    explanation: "Unit digit of 2467 is 7. Power cycle of 7 is 4 (7, 9, 3, 1). Power 153 % 4 = 1. So 7^153 ends in 7. Unit digit of 341 is 1, and 1^72 ends in 1. Product unit digit = 7 * 1 = 7."
  },
  {
    id: 8,
    question: "The average age of a husband and wife was 23 years when they married 5 years ago. The average age of the husband, wife, and child born during the interval is 20 years now. How old is the child?",
    options: ["1 year", "2 years", "3 years", "4 years"],
    correctAnswer: "4 years",
    explanation: "Sum of husband & wife's age 5 years ago = 23 * 2 = 46. Sum of their ages now = 46 + (5 * 2) = 56. Sum of husband, wife, and child's age now = 20 * 3 = 60. Child's age now = 60 - 56 = 4 years."
  },
  {
    id: 9,
    question: "If the price of petrol increases by 25%, by how much percentage must a motorist reduce consumption so that expenditure remains unchanged?",
    options: ["15%", "20%", "25%", "30%"],
    correctAnswer: "20%",
    explanation: "Reduction in consumption = (R / (100 + R)) * 100 = (25 / 125) * 100 = (1/5) * 100 = 20%."
  },
  {
    id: 10,
    question: "Two cards are drawn together from a pack of 52 cards. What is the probability that one is a spade and the other is a heart?",
    options: ["13/102", "26/51", "13/51", "39/102"],
    correctAnswer: "13/51",
    explanation: "Total ways to choose 2 cards = 52C2 = 1326. Ways to choose 1 spade (from 13) and 1 heart (from 13) = 13C1 * 13C1 = 169. Probability = 169/1326 = 13/51."
  },
  {
    id: 11,
    question: "Six friends A, B, C, D, E, and F are sitting in a circle facing the center. F is to the immediate left of A. B is opposite to E. C is between A and B. Who is sitting opposite to D?",
    options: ["A", "C", "F", "E"],
    correctAnswer: "A",
    explanation: "Arranging clockwise: F, A, C, B. Since B is opposite E, E is next to F. Thus, the remaining position for D is opposite A. Hence, A is sitting opposite D."
  },
  {
    id: 12,
    question: "Pointing to a photograph of a boy, Suresh said, 'He is the son of the only son of my mother.' How is Suresh related to that boy?",
    options: ["Brother", "Uncle", "Cousin", "Father"],
    correctAnswer: "Father",
    explanation: "Suresh's mother's only son is Suresh himself. The boy is the son of Suresh, making Suresh the father of the boy."
  },
  {
    id: 13,
    question: "If in a certain language, CHAMPION is coded as HCMAIPNO, how is NEGATIVE coded in that code?",
    options: ["ENGATIEV", "ENAGITEV", "ENAGETIV", "ENGATVEI"],
    correctAnswer: "ENAGITEV",
    explanation: "Letters are swapped in pairs: CH -> HC, AM -> MA, PI -> IP, ON -> NO. Applying this to NEGATIVE gives NE -> EN, GA -> AG, TI -> IT, VE -> EV. The code is ENAGITEV."
  },
  {
    id: 14,
    question: "Look at this series: 2, 1, (1/2), (1/4), ... What number should come next?",
    options: ["(1/3)", "(1/8)", "(2/8)", "(1/16)"],
    correctAnswer: "(1/8)",
    explanation: "This is a geometric progression where each term is half of the previous term. The next term is (1/4) * (1/2) = (1/8)."
  },
  {
    id: 15,
    question: "Statements: All bags are pockets. All pockets are pouches. Conclusions: I. All bags are pouches. II. Some pouches are bags. Which conclusions follow?",
    options: ["Only conclusion I follows", "Only conclusion II follows", "Either I or II follows", "Both I and II follow"],
    correctAnswer: "Both I and II follow",
    explanation: "Since all bags are pockets and all pockets are pouches, then all bags must be pouches (I is true). Since all bags are pouches, at least some pouches are bags (II is true)."
  },
  {
    id: 16,
    question: "Find the angle between the hour hand and the minute hand of a clock when the time is 8:30.",
    options: ["60 degrees", "75 degrees", "85 degrees", "90 degrees"],
    correctAnswer: "75 degrees",
    explanation: "Angle formula = |30H - 5.5M| where H = 8, M = 30. Angle = |30(8) - 5.5(30)| = |240 - 165| = 75 degrees."
  },
  {
    id: 17,
    question: "A man walks 5 km toward South, then turns right and walks 3 km. He turns left and walks 5 km. In which direction is he now from his starting point?",
    options: ["South", "South-West", "South-East", "North-West"],
    correctAnswer: "South-West",
    explanation: "Starting at (0,0): South 5km -> (0, -5). Turns right (West) 3km -> (-3, -5). Turns left (South) 5km -> (-3, -10). The coordinates (-3, -10) place him South-West of the origin."
  },
  {
    id: 18,
    question: "What was the day of the week on 15th August 1947?",
    options: ["Wednesday", "Thursday", "Friday", "Saturday"],
    correctAnswer: "Friday",
    explanation: "1946 years + period from Jan 1 to Aug 15 1947. Odd days in 1600 years = 0. Odd days in 300 years = 1. Odd days in 46 years = (11 leap years * 2) + (35 ordinary years * 1) = 57 odd days = 1 odd day. Days in 1947 till Aug 15 = 227 days = 3 odd days. Total odd days = 1 (for 300 yrs) + 1 (for 46 yrs) + 3 (for 1947 days) = 5 odd days. The 5th day is Friday."
  },
  {
    id: 19,
    question: "Is integer x even? Statement I: x is a multiple of 4. Statement II: x is a multiple of 3. Which statements are sufficient?",
    options: ["Statement I alone is sufficient", "Statement II alone is sufficient", "Both statements together are sufficient", "Neither statement alone nor together is sufficient"],
    correctAnswer: "Statement I alone is sufficient",
    explanation: "From statement I, since x is a multiple of 4, x must be even (e.g. 4, 8, 12...). Thus Statement I alone is sufficient. Statement II is not sufficient since x could be 3 (odd) or 6 (even)."
  },
  {
    id: 20,
    question: "Choose the word that is most similar in meaning to 'ABANDON':",
    options: ["Retain", "Relinquish", "Support", "Cherish"],
    correctAnswer: "Relinquish",
    explanation: "Abandon means to leave behind, discard, or give up. Relinquish means to voluntarily cease to keep or claim, which is the most similar in meaning."
  }
];

interface AptitudePracticeProps {
  onAddXP?: (xp: number) => void;
  onCompleteQuiz?: (score: number) => void;
}

export default function AptitudePractice({ onAddXP, onCompleteQuiz }: AptitudePracticeProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSelectOption = (questionId: number, option: string) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleJumpToQuestion = (index: number) => {
    setCurrentIdx(index);
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
    setIsSubmitted(false);
  };

  // Evaluation Metrics
  const totalQuestions = QUIZ_QUESTIONS.length;
  const correctCount = QUIZ_QUESTIONS.filter(q => selectedAnswers[q.id] === q.correctAnswer).length;
  const attemptedCount = Object.keys(selectedAnswers).length;
  const scorePercentage = Math.round((correctCount / totalQuestions) * 100);

  const getEvaluationTier = (percentage: number) => {
    if (percentage >= 80) {
      return {
        title: "Elite Master",
        color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
        note: "Outstanding! You are in the top bracket for Tier-1 engineering placement eligibility."
      };
    }
    if (percentage >= 50) {
      return {
        title: "Proficient Pass",
        color: "text-blue-400 border-blue-500/20 bg-blue-500/5",
        note: "Good job! You have established a solid logical baseline. Fine-tune your speed to target elite drives."
      };
    }
    return {
      title: "Needs Revision",
      color: "text-rose-400 border-rose-500/20 bg-rose-500/5",
      note: "Score is below placement parameters. We recommend reviewing the resolution logic and attempting again."
    };
  };

  const evaluation = getEvaluationTier(scorePercentage);
  const activeQuestion = QUIZ_QUESTIONS[currentIdx];
  const progressPercent = Math.round((attemptedCount / totalQuestions) * 100);

  return (
    <div className="space-y-6 animate-fade-in duration-300 max-w-5xl mx-auto">
      {/* BRAND & PROGRESS HEADLINE */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <h2 className="text-xl font-black text-white tracking-wide flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#22d3ee] animate-pulse" />
            Logical Reasoning & Aptitude Evaluation
          </h2>
          <p className="text-xs text-gray-400 mt-0.5 font-medium">
            Placement training matrix • 20 high-fidelity challenge nodes
          </p>
        </div>
        {isSubmitted && (
          <button 
            onClick={handleResetQuiz}
            className="w-fit px-4.5 py-2.5 bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] hover:border-white/[0.15] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Re-attempt Session
          </button>
        )}
      </div>

      {!isSubmitted ? (
        /* ACTIVE QUIZ WIZARD LAYOUT */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT: MAIN QUIZ PANEL */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Progress Bar Header */}
            <div className="bg-[#0b1329]/40 border border-white/[0.06] rounded-2xl p-5 space-y-3 shadow-xl">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-[#22d3ee] uppercase tracking-widest text-[10px]">Challenge Progression</span>
                <span className="text-gray-300 font-mono">{attemptedCount} / {totalQuestions} Answered ({progressPercent}%)</span>
              </div>
              <div className="w-full bg-white/[0.04] h-2 rounded-full overflow-hidden border border-white/[0.02]">
                <div 
                  className="bg-gradient-to-r from-purple-600 via-[#3b82f6] to-cyan-400 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Question Card Display */}
            <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
              <div className="flex items-start gap-4">
                <span className="text-xs font-black text-[#22d3ee] bg-[#22d3ee]/10 border border-[#22d3ee]/20 h-7 w-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  {currentIdx + 1}
                </span>
                <h3 className="text-base font-extrabold text-gray-100 leading-relaxed">
                  {activeQuestion.question}
                </h3>
              </div>

              {/* Options Selection Stack */}
              <div className="space-y-3 pl-11">
                {activeQuestion.options.map((option) => {
                  const isSelected = selectedAnswers[activeQuestion.id] === option;
                  
                  return (
                    <button
                      key={option}
                      onClick={() => handleSelectOption(activeQuestion.id, option)}
                      className={`w-full text-left px-5 py-4 rounded-xl border text-xs font-semibold transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                        isSelected 
                          ? "bg-blue-500/10 border-blue-500/40 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.1)]" 
                          : "bg-white/[0.01] border-white/[0.06] hover:bg-white/[0.03] hover:border-white/[0.12] text-gray-400 hover:text-gray-200"
                      }`}
                    >
                      <span>{option}</span>
                      <div className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center transition-all ${
                        isSelected 
                          ? "border-blue-400 bg-blue-400" 
                          : "border-white/[0.12] bg-transparent group-hover:border-white/[0.25]"
                      }`}>
                        {isSelected && <div className="h-2 w-2 rounded-full bg-[#050816]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation Button Controls */}
            <div className="flex justify-between items-center">
              <button
                onClick={handlePrev}
                disabled={currentIdx === 0}
                className="px-5 py-3 bg-white/[0.03] hover:bg-white/[0.07] disabled:opacity-30 disabled:pointer-events-none border border-white/[0.08] hover:border-white/[0.15] text-gray-300 font-bold rounded-xl text-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>
              
              {currentIdx === totalQuestions - 1 ? (
                <button
                  onClick={() => {
                    setIsSubmitted(true);
                    if (onAddXP) {
                      const gainedXP = 100 + correctCount * 25;
                      onAddXP(gainedXP);
                    }
                    if (onCompleteQuiz) {
                      onCompleteQuiz(scorePercentage);
                    }
                  }}
                  disabled={attemptedCount === 0}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 via-[#3b82f6] to-[#06b6d4] hover:opacity-95 text-white font-black rounded-xl text-xs transition-all tracking-wide shadow-lg shadow-[#3b82f6]/10 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-40 disabled:pointer-events-none flex items-center gap-2 cursor-pointer"
                >
                  Finalize & Evaluate Marks <CheckCircle2 className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-5 py-3 bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] hover:border-white/[0.15] text-gray-300 font-bold rounded-xl text-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* RIGHT: QUESTION MATRIX QUICK NAVIGATION */}
          <div className="lg:col-span-4 bg-white/[0.01] border border-white/[0.06] rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 pb-3 border-b border-white/[0.05]">
              <HelpCircle className="w-4 h-4 text-[#22d3ee]" />
              <h4 className="text-xs font-black uppercase tracking-wider text-gray-300">Question Matrix</h4>
            </div>

            <div className="grid grid-cols-5 gap-2.5">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const isCurrent = currentIdx === idx;
                const isAnswered = !!selectedAnswers[q.id];
                
                let badgeStyle = "border-white/[0.06] bg-white/[0.005] text-gray-500 hover:border-white/[0.15] hover:bg-white/[0.02]";
                if (isAnswered) {
                  badgeStyle = "border-blue-500/30 bg-blue-500/5 text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/10";
                }
                if (isCurrent) {
                  badgeStyle = "border-[#22d3ee]/50 bg-gradient-to-br from-purple-600/30 to-blue-500/30 text-white font-extrabold shadow-[0_0_10px_rgba(6,182,212,0.15)]";
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => handleJumpToQuestion(idx)}
                    className={`h-9 w-full rounded-xl border text-xs font-semibold flex items-center justify-center transition-all cursor-pointer ${badgeStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            
            <div className="pt-2 text-[10px] text-gray-500 leading-relaxed space-y-1.5 font-bold uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full border border-blue-500/30 bg-blue-500/5" />
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full border border-[#22d3ee]/50 bg-[#22d3ee]/10" />
                <span>Active Selection</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* EVALUATED MARKS SUMMARY & BREAKDOWN DETAILS */
        <div className="space-y-8 animate-fade-in duration-300">
          
          {/* 1. SCORE SUMMARY PERFORMANCE RADIAL CONTAINER */}
          <div className="bg-white/[0.02] backdrop-blur-md border border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-center gap-5">
              <div className="h-16 w-16 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-amber-400">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <span className={`px-2.5 py-1 border text-[9px] font-black tracking-widest uppercase rounded-lg ${evaluation.color}`}>
                  {evaluation.title}
                </span>
                <h3 className="text-3xl font-black text-white mt-2">
                  Session Score: <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-[#22d3ee] font-mono">{correctCount} / {totalQuestions}</span>
                </h3>
                <p className="text-xs text-gray-400 mt-1 max-w-xl leading-relaxed">{evaluation.note}</p>
              </div>
            </div>

            {/* Circular score display */}
            <div className="flex items-center gap-4 border-l border-white/[0.08] pl-0 md:pl-8">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black font-mono text-[#22d3ee]">{scorePercentage}%</span>
                <span className="text-[9px] font-black uppercase text-gray-500 tracking-wider mt-0.5">Evaluation Success</span>
              </div>
            </div>
          </div>

          {/* 2. CHALLENGE ANOMALIES BREAKDOWN (REVIEW MODE) */}
          <div className="space-y-5">
            <div className="flex items-center gap-2 pb-1">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              <h3 className="text-base font-black text-white tracking-wide">Review & Resolution Explanations</h3>
            </div>

            <div className="space-y-4">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const isCorrect = selectedAnswers[q.id] === q.correctAnswer;
                const userChoice = selectedAnswers[q.id];
                const hasSelected = !!userChoice;

                return (
                  <div key={q.id} className="bg-white/[0.015] border border-white/[0.06] hover:border-white/[0.1] rounded-2xl p-6 space-y-4 transition-all">
                    {/* Header: Status Indicator */}
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-black text-gray-500 bg-white/[0.03] border border-white/[0.06] h-6 w-6 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <h4 className="text-sm font-bold text-gray-200 leading-relaxed">{q.question}</h4>
                      </div>
                      
                      <span className={`px-2.5 py-0.5 border text-[9px] font-black uppercase tracking-wider rounded-md shrink-0 flex items-center gap-1.5 ${
                        isCorrect 
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                          : "bg-rose-500/10 border-rose-500/20 text-rose-400"
                      }`}>
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" /> Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3" /> Incorrect
                          </>
                        )}
                      </span>
                    </div>

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-9">
                      {q.options.map((option) => {
                        const isOptionSelected = userChoice === option;
                        const isOptionCorrect = q.correctAnswer === option;
                        
                        let optionStyle = "bg-white/[0.005] border-white/[0.04] text-gray-500 opacity-60";
                        if (isOptionCorrect) {
                          optionStyle = "bg-emerald-500/10 border-emerald-500/40 text-emerald-400";
                        } else if (isOptionSelected && !isCorrect) {
                          optionStyle = "bg-rose-500/10 border-rose-500/40 text-rose-400";
                        }

                        return (
                          <div
                            key={option}
                            className={`px-4 py-3 rounded-xl border text-xs font-semibold flex items-center justify-between ${optionStyle}`}
                          >
                            <span>{option}</span>
                            {isOptionCorrect && <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />}
                            {isOptionSelected && !isCorrect && <XCircle className="w-4.5 h-4.5 text-rose-400 shrink-0" />}
                          </div>
                        );
                      })}
                    </div>

                    {/* Logic Resolution Explanation Banners */}
                    <div className="mt-4 ml-9 p-4 bg-white/[0.01] border-l-2 border-[#3b82f6]/40 rounded-r-2xl space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-indigo-400">
                        <Award className="w-3.5 h-3.5" /> Resolution Logic Explanation
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed font-medium">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}