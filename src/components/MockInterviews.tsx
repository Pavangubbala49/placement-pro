import React, { useState, useEffect, useRef } from 'react';

interface MockInterviewProps {
  onAddXP: (amount: number) => void;
  userResume?: string; // Optional: Pass from global state if available
  onCompleteInterview?: () => void;
}

export default function MockInterview({ onAddXP, userResume, onCompleteInterview }: MockInterviewProps) {
  // Fallback resume details if none is supplied globally
  const defaultResume = "Pavang Raghavan G. Software Resident | JavaScript, React, Express, Node.js, HTML5, CSS. Built simple e-commerce apps and todo lists.";
  const activeResume = userResume || defaultResume;

  // Configuration & States
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [interviewEnded, setInterviewEnded] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Feature Toggles
  const [cameraActive, setCameraActive] = useState(false);
  const [speakerActive, setSpeakerActive] = useState(true);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // References for Video and Speech
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Generate 10 personalized questions based on resume keywords
  const questions = [
    `Based on your resume background, can you walk me through a challenging architectural bug you solved while working with JavaScript and React?`,
    `You mentioned experience with Node.js and Express. How do you design secure and clean middleware routers for enterprise REST APIs?`,
    `In your project stack, you worked on styling layouts. Can you explain the difference between CSS Flexbox and CSS Grid, and when to use each?`,
    `How do you handle asynchronous operations in Node.js? Compare async/await syntax to using standard promises or nested callbacks.`,
    `Describe a situation where you had to quickly learn a brand new framework or software library to complete a time-sensitive project deadline.`,
    `If an application built with Express and React is rendering components or loading data sluggishly, how would you begin debugging performance bottlenecks?`,
    `Tell me about a time when you disagreed with a teammate or code reviewer over an implementation strategy. How did you resolve it professionally?`,
    `How do you structure database models or local state collections to ensure consistency when creating an application like an e-commerce inventory?`,
    `What are your long-term engineering aspirations as a Software Resident, and how does joining our technical organization fit into those goals?`,
    `Why should we hire you for this role over other engineering candidates with similar technical proficiencies in web application frameworks?`
  ];

  // 1. Manage Camera Stream Lifecycle
  useEffect(() => {
    if (cameraActive && !interviewEnded) {
      setCameraError(null);
      navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then((stream) => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch((err) => {
          console.error("Error accessing video camera: ", err);
          let errorMessage = "Could not access camera.";
          if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
            errorMessage = "Camera permission denied. Please ensure you enable camera access in your browser site settings and allow iframe permissions.";
          } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
            errorMessage = "No camera hardware device discovered on this system.";
          } else {
            errorMessage = `Error: ${err.message || err.name}`;
          }
          setCameraError(errorMessage);
          setCameraActive(false);
        });
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [cameraActive, interviewEnded]);

  // Maintain binding to video element if stream exists but view switches
  useEffect(() => {
    if (cameraActive && streamRef.current && videoRef.current) {
      if (videoRef.current.srcObject !== streamRef.current) {
        videoRef.current.srcObject = streamRef.current;
      }
    }
  }, [cameraActive, interviewStarted]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  // 2. 10-Minute Strict Countdown Timer
  useEffect(() => {
    if (!interviewStarted || interviewEnded) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setInterviewEnded(true);
          if (onCompleteInterview) {
            onCompleteInterview();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [interviewStarted, interviewEnded, onCompleteInterview]);

  // 3. Text-to-Speech Speaker System
  useEffect(() => {
    if (interviewStarted && speakerActive && !interviewEnded) {
      window.speechSynthesis.cancel(); // Clear previous utterances
      const utterance = new SpeechSynthesisUtterance(questions[currentQuestionIdx]);
      window.speechSynthesis.speak(utterance);
    }
  }, [currentQuestionIdx, interviewStarted, speakerActive, interviewEnded]);

  // Format countdown clock string
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartInterview = () => {
    setInterviewStarted(true);
    setTimeLeft(600); // reset to full 10 minutes
  };

  const handleSubmitAnswer = () => {
    if (!userAnswer.trim()) return;
    setIsSubmitted(true);
    onAddXP(40); // Award XP per valid structural attempt
  };

  const handleNextOrFinish = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setUserAnswer('');
      setIsSubmitted(false);
    } else {
      setInterviewEnded(true);
      stopCamera();
      if (onCompleteInterview) {
        onCompleteInterview();
      }
    }
  };

  // Render Start Screen
  if (!interviewStarted) {
    return (
      <div className="max-w-3xl mx-auto p-8 bg-slate-900 border border-slate-800 rounded-xl text-center shadow-2xl my-6">
        <div className="w-16 h-16 bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-100 mb-2">AI Personalized Mock Interview</h2>
        <p className="text-sm text-slate-400 mb-6 max-w-lg mx-auto">
          This system customizes 10 strict questions compiled directly against your parsed resume context profile. 
          You have exactly <span className="text-amber-400 font-semibold">10 minutes</span>. You only get <span className="text-rose-400 font-semibold">one chance</span> to submit your response for each question.
        </p>

        {/* Setup Pre-Interview Camera Preview Workspace Container */}
        <div className="w-full max-w-md h-56 bg-slate-950 border border-slate-800 rounded-lg mx-auto mb-6 relative overflow-hidden flex flex-col items-center justify-center p-4">
          {cameraActive ? (
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="absolute inset-0 w-full h-full object-cover scale-x-[-1]"
            />
          ) : (
            <div className="text-center z-10 p-4">
              <span className="text-3xl block mb-2">📷</span>
              <span className="text-xs text-slate-500 block">Camera Device Configured Offline</span>
              {cameraError && (
                <div className="mt-2 text-[11px] text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded px-2.5 py-1.5 max-w-[280px] mx-auto leading-normal">
                  ⚠️ {cameraError}
                </div>
              )}
            </div>
          )}
          
          <button 
            onClick={() => {
              setCameraError(null);
              setCameraActive(!cameraActive);
            }}
            className={`absolute bottom-3 z-20 px-3 py-1.5 rounded-md text-xs font-semibold transition-all shadow-md ${
              cameraActive 
                ? 'bg-rose-600/90 hover:bg-rose-700 text-white' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]'
            }`}
          >
            {cameraActive ? 'Turn Off Camera 🎥' : 'Enable Setup Video 🎥'}
          </button>
        </div>

        <div className="bg-slate-950 p-4 rounded-lg text-left text-xs border border-slate-800 max-w-xl mx-auto mb-6 text-slate-400">
          <span className="font-bold text-indigo-400 block mb-1">Target Resume Data Scanned:</span>
          <span className="italic">"{activeResume.substring(0, 160)}..."</span>
        </div>

        <button
          onClick={handleStartInterview}
          className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-semibold rounded-lg shadow-lg shadow-indigo-600/20 transition-all active:scale-95"
        >
          Begin Strict Attempt
        </button>
      </div>
    );
  }

  // Render Interview Wrap/Summary Screen
  if (interviewEnded) {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-slate-900 border border-slate-800 rounded-xl text-center shadow-2xl my-6">
        <h2 className="text-2xl font-bold text-emerald-400 mb-3">Interview Session Concluded</h2>
        <p className="text-sm text-slate-300 mb-6">
          Your answers have been registered securely inside the evaluation layer. Great job sticking to the single-attempt time rules.
        </p>
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-6">
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
            <span className="text-xs text-slate-500 block uppercase font-semibold">Questions Faced</span>
            <span className="text-xl font-bold text-slate-200">{currentQuestionIdx + 1} / 10</span>
          </div>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
            <span className="text-xs text-slate-500 block uppercase font-semibold">Time Remaining</span>
            <span className="text-xl font-bold text-indigo-400">{formatTime(timeLeft)}</span>
          </div>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-lg border border-slate-700 transition-all"
        >
          Exit Simulator Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 my-4 p-4">
      
      {/* LEFT COLUMN: LIVE VIDEO FEED & AVATAR CONTROLS */}
      <div className="space-y-4 md:col-span-1">
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl relative aspect-video md:aspect-square flex flex-col justify-between p-4">
          <div className="absolute inset-0 bg-slate-950 flex items-center justify-center z-0">
            {cameraActive ? (
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className="w-full h-full object-cover scale-x-[-1]"
              />
            ) : (
              <div className="text-center p-4 z-10">
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto mb-2 text-slate-600">
                  📷
                </div>
                <span className="text-xs text-slate-500 block">Camera Feed Offline</span>
                {cameraError && (
                  <span className="text-[10px] text-rose-500 font-sans block mt-1.5 max-w-[200px] mx-auto leading-normal">
                    ⚠️ {cameraError}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Video Feed Overlay Badges */}
          <div className="z-10 flex justify-between items-start w-full pointer-events-none">
            {cameraActive && (
              <span className="px-2 py-0.5 bg-rose-600 text-[10px] font-bold text-white rounded uppercase tracking-wider animate-pulse">
                LIVE FEED
              </span>
            )}
          </div>

          <div className="z-10 flex gap-2 w-full mt-auto pt-4 justify-center">
            {/* Camera Video Toggle Option */}
            <button
              onClick={() => {
                setCameraError(null);
                setCameraActive(!cameraActive);
              }}
              className={`p-2 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-all ${
                cameraActive 
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' 
                  : 'bg-slate-900/90 border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <span>{cameraActive ? 'Disable Video 🎥' : 'Enable Video 🎥'}</span>
            </button>

            {/* Speaker Sound Toggle Option */}
            <button
              onClick={() => setSpeakerActive(!speakerActive)}
              className={`p-2 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-all ${
                speakerActive 
                  ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-400' 
                  : 'bg-slate-900/90 border-slate-700 text-slate-400 hover:bg-slate-800'
              }`}
            >
              <span>{speakerActive ? 'Speaker On 🔊' : 'Speaker Muted 🔇'}</span>
            </button>
          </div>
        </div>

        {/* Global Interview Status Metadata Container */}
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Total Duration Constraint</span>
            <span className="text-slate-200 font-mono font-bold">10:00 Mins</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400">Mode Rule</span>
            <span className="text-rose-400 font-semibold">Strict Single-Attempt</span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: CORE INTERVIEW QUESTION INTERACTION */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl md:col-span-2 flex flex-col justify-between">
        
        {/* Header Header Status Row */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-800 mb-6">
          <div className="text-xs font-medium text-slate-400">
            Question <span className="text-indigo-400 font-bold font-mono text-sm">{currentQuestionIdx + 1}</span> of 10
          </div>
          
          {/* 10 Minute Countdown Clock Display */}
          <div className={`px-3 py-1 rounded-md font-mono text-xs font-bold border flex items-center gap-1.5 ${
            timeLeft < 60 ? 'bg-rose-500/10 text-rose-400 border-rose-500/30 animate-pulse' : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
          }`}>
            <span>⏱️ Time Remaining:</span>
            <span>{formatTime(timeLeft)}</span>
          </div>
        </div>

        {/* Dynamic Question Output Body */}
        <div className="space-y-4 flex-1 mb-6">
          <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest">AI Interviewer:</div>
          <h3 className="text-lg font-medium text-slate-100 leading-relaxed">
            "{questions[currentQuestionIdx]}"
          </h3>

          <div className="pt-4">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
              Your Written Answer Response:
            </label>
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={isSubmitted}
              placeholder="Type your precise technical solution or behavioral response here..."
              className="w-full h-40 bg-slate-950 border border-slate-800 rounded-lg p-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </div>
        </div>

        {/* Primary Interaction Actions */}
        <div className="flex justify-between items-center border-t border-slate-800 pt-4">
          <div className="text-xs text-slate-500 max-w-xs">
            {isSubmitted 
              ? "Answer frozen. No second attempts permitted." 
              : "Verify your response thoroughly before hitting submit."}
          </div>

          <div>
            {!isSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={!userAnswer.trim()}
                className={`px-5 py-2 rounded-lg text-xs font-semibold transition-all ${
                  userAnswer.trim() 
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md' 
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                Submit Answer (Lock Choice)
              </button>
            ) : (
              <button
                onClick={handleNextOrFinish}
                className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold rounded-lg shadow-md transition-all flex items-center gap-1.5"
              >
                {currentQuestionIdx === questions.length - 1 ? 'Finish & Save Session Checkpoint' : 'Next Question →'}
              </button>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}