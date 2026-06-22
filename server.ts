import express from "express";
import path from "path";
import dns from "dns";
import { analyzeResumeATS, evaluateInterviewResponse, askChatbotDoubt } from "./src/server/ai.controller.js";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Ensure local DNS resolution is configured sensibly
dns.setDefaultResultOrder?.("ipv4first");

// In-Memory Database representing PostgreSQL state for gamified operations
let studentProfile = {
  xp: 1450,
  level: 4,
  currentStreak: 5,
  highestStreak: 12,
  branch: "Computer Science & Engineering",
  gpa: 8.9,
  rank: "Top 5%",
  xpHistory: [
    { date: "Day 1", xp: 120 },
    { date: "Day 5", xp: 350 },
    { date: "Day 10", xp: 680 },
    { date: "Day 15", xp: 920 },
    { date: "Day 20", xp: 1200 },
    { date: "Today", xp: 1450 }
  ]
};

function addXPToProfile(amount: number) {
  studentProfile.xp += amount;
  studentProfile.level = Math.floor(studentProfile.xp / 400) + 1;
  const todayEntry = studentProfile.xpHistory.find(h => h.date === "Today");
  if (todayEntry) {
    todayEntry.xp = studentProfile.xp;
  }
}

// Seeded coding problems
const codingProblems = [
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "EASY",
    timeLimit: "1.0s",
    memoryLimit: "256MB",
    category: "Arrays & Hashing",
    companyTags: ["Google", "Microsoft", "Amazon"],
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
    inputFormat: "nums = [2, 7, 11, 15], target = 9",
    outputFormat: "[0, 1]",
    sampleInput: "nums = [3, 2, 4], target = 6",
    sampleOutput: "[1, 2]",
    initialCode: "function twoSum(nums, target) {\n    // Write your high-performance code here\n    \n}",
    testCases: [
      { input: "[2,7,11,15], target = 9", output: "[0,1]" },
      { input: "[3,2,4], target = 6", output: "[1,2]" }
    ]
  },
  {
    id: "lru-cache",
    title: "LRU Cache Architecture",
    difficulty: "MEDIUM",
    timeLimit: "2.0s",
    memoryLimit: "512MB",
    category: "System Design / Linked Lists",
    companyTags: ["Vercel", "Stripe", "Uber"],
    description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.\n\nImplement the `LRUCache` class with `get(key)` and `put(key, value)` opertions in O(1) average time complexity.",
    inputFormat: '["LRUCache", "put", "put", "get", "put", "get"]\n[[2], [1, 1], [2, 2], [1], [3, 3], [2]]',
    outputFormat: "[null, null, null, 1, null, -1]",
    sampleInput: "put(1, 1), put(2, 2), get(1)",
    sampleOutput: "value: 1",
    initialCode: "class LRUCache {\n    constructor(capacity) {\n        this.capacity = capacity;\n        this.cache = new Map();\n    }\n    \n    get(key) {\n        // Fetch and refresh status\n    }\n    \n    put(key, value) {\n        // Add key, evict if capacity overflow\n    }\n}",
    testCases: [
      { input: "capacity = 2, put(1, 1), put(2, 2), get(1)", output: "1" }
    ]
  },
  {
    id: "median-arrays",
    title: "Median of Sorted Arrays",
    difficulty: "HARD",
    timeLimit: "1.5s",
    memoryLimit: "256MB",
    category: "Binary Search",
    companyTags: ["Google", "LeetCode", "Meta"],
    description: "Given two sorted arrays `nums1` and `nums2` of size `m` and `n` respectively, return the median of the two sorted arrays.\n\nThe overall run time complexity should be O(log(m+n)).",
    inputFormat: "nums1 = [1, 3], nums2 = [2]",
    outputFormat: "2.00000",
    sampleInput: "nums1 = [1, 2], nums2 = [3, 4]",
    sampleOutput: "2.50000",
    initialCode: "function findMedianSortedArrays(nums1, nums2) {\n    // Write highly optimized binary search logic\n    \n}",
    testCases: [
      { input: "[1,3], [2]", output: "2.0" }
    ]
  }
];

// Seeded Job Drives with static company tracks
let jobDrives = [
  {
    id: "drive-google",
    companyName: "Google",
    logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=80&h=80&q=80",
    roleName: "Backend Engineer - Cloud Platform",
    minGPA: 8.5,
    allowedBranches: ["Computer Science", "Information Technology", "Electronics"],
    eligibilityDescription: "Min GPA 8.5, knowledge of Go, Python or Java, Cloud Architecture base, clean algorithms history.",
    location: "Mountain View, CA (Hybrid)",
    packageLPA: 45,
    deadline: "2026-07-30",
    status: "NOT_APPLIED"
  },
  {
    id: "drive-microsoft",
    companyName: "Microsoft",
    logo: "https://images.unsplash.com/photo-1625014020903-e329f586c990?auto=format&fit=crop&w=80&h=80&q=80",
    roleName: "Software Engineer II - Azure AI",
    minGPA: 7.5,
    allowedBranches: ["Computer Science", "Information Technology", "AI/ML Branch"],
    eligibilityDescription: "Min GPA 7.5, knowledge of TypeScript/React, Azure services familiarity, strong system understanding.",
    location: "Redmond, WA (Onsite)",
    packageLPA: 38,
    deadline: "2026-06-25",
    status: "APPLIED"
  },
  {
    id: "drive-vercel",
    companyName: "Vercel",
    logo: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=80&h=80&q=80",
    roleName: "Principal UI Engineer - Design Systems",
    minGPA: 6.5,
    allowedBranches: ["Computer Science", "Electrical", "Mechanical", "Civil"],
    eligibilityDescription: "Active open source frontend contributions, Next.js prowess, Framer Motion expertise.",
    location: "Remote (Global)",
    packageLPA: 50,
    deadline: "2026-08-15",
    status: "NOT_APPLIED"
  },
  {
    id: "drive-stripe",
    companyName: "Stripe",
    logo: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=80&h=80&q=80",
    roleName: "Security Architect - FinTech Guard",
    minGPA: 8.0,
    allowedBranches: ["Computer Science", "Information Security"],
    eligibilityDescription: "Deep focus on OAuth protocols, PostgreSQL isolation levels security, and crypto signatures.",
    location: "San Francisco, CA",
    packageLPA: 42,
    deadline: "2026-06-18",
    status: "NOT_APPLIED"
  }
];

// Seeded Aptitude and Logical Reasoning Question Banks
const aptitudeQuestions = [
  {
    id: "apt-1",
    question: "A company doubles its cloud instances index every 6 hours. If they started with 5 instances at midnight Monday, how many instances will be operational at midnight Wednesday?",
    options: ["10instances", "160 instances", "1280 instances", "2560 instances"],
    correctIndex: 2,
    explanation: "From midnight Monday to midnight Wednesday is 48 hours. 48 hours / 6 hour periods = 8 cycles of doubling. Formula: 5 * (2^8) = 5 * 256 = 1280 instances.",
    category: "Quantitative"
  },
  {
    id: "apt-2",
    question: "Select the next term in the logical series: G, I, L, P, S, ...",
    options: ["U", "W", "X", "Y"],
    correctIndex: 1,
    explanation: "Let us convert letters to positions: G=7, I=9 (+2), L=12 (+3), P=16 (+4), S=19 (+3), following a pattern of +2, +3, +4, then +3, then next should be +4. S (19) + 4 = W (23).",
    category: "Logical Reasoning"
  },
  {
    id: "apt-3",
    question: "When a system designer upgrades isolated PostgreSQL transactions to Repeatable Read level, which anomaly is successfully prevented?",
    options: ["Dirty Reads only", "Dirty Reads and Non-Repeatable Reads", "Phantom Reads only", "All anomalies including Serialization"],
    correctIndex: 1,
    explanation: "The Repeatable Read level in standard SQL (and PostgreSQL) prevents Dirty Reads (reading uncommitted data) as well as Non-Repeatable Reads (reading row changes while statement re-runs). Phantom reads are also structurally forbidden in Postgres Repeatable Read.",
    category: "Technical CS"
  }
];

const app = express();

// Configure Express body decoders
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

  // --- API ROUTES FIRST ---

  // User details
  app.get("/api/profile", (req, res) => {
    res.json(studentProfile);
  });

  // Action: reset metrics
  app.post("/api/profile/reset", (req, res) => {
    studentProfile = {
      xp: 0,
      level: 1,
      currentStreak: 0,
      highestStreak: 0,
      branch: "Computer Science & Engineering",
      gpa: 8.9,
      rank: "Unranked",
      xpHistory: [
        { date: "Day 1", xp: 0 },
        { date: "Day 5", xp: 0 },
        { date: "Day 10", xp: 0 },
        { date: "Day 15", xp: 0 },
        { date: "Day 20", xp: 0 },
        { date: "Today", xp: 0 }
      ]
    };
    res.json({ message: "Metrics reset successful.", profile: studentProfile });
  });

  // Resume Analyzer
  app.post("/api/resume/analyze-ats", async (req, res, next) => {
    // Before calling, hook telemetry update to reward the player on analyzing a resume!
    addXPToProfile(150);
    next();
  }, analyzeResumeATS);

  // Mock Interview evaluation
  app.post("/api/interview/evaluate-response", async (req, res, next) => {
    // Reward XP for recording mock interviews!
    addXPToProfile(250);
    next();
  }, evaluateInterviewResponse);

  // Chatbot Doubt Assistant
  app.post("/api/chatbot/ask", async (req, res, next) => {
    // Reward XP for active problem solving queries!
    addXPToProfile(15);
    next();
  }, askChatbotDoubt);

  // Practice module questions list
  app.get("/api/problems", (req, res) => {
    res.json(codingProblems);
  });

  // Single practice question
  app.get("/api/problems/:id", (req, res) => {
    const problem = codingProblems.find(p => p.id === req.params.id);
    if (!problem) {
      res.status(404).json({ error: "Problem not found" });
      return;
    }
    res.json(problem);
  });

  // Execute Code Submission (Mock Online Judge with syntax-praise & gamified rewards)
  app.post("/api/problems/:id/submit", (req, res) => {
    const { code } = req.body;
    const problem = codingProblems.find(p => p.id === req.params.id);
    
    if (!problem) {
      res.status(404).json({ error: "Problem not found" });
      return;
    }

    if (!code || code.trim().length < 15) {
      res.json({
        status: "COMPILE ERROR",
        message: "Compilation error: Empty block or inadequate function definition.",
        xpGained: 0
      });
      return;
    }

    // Determine difficulty reward
    let expGained = 120;
    if (problem.difficulty === "MEDIUM") expGained = 240;
    if (problem.difficulty === "HARD") expGained = 380;

    // We simulate check of basic symbols/keywords or algorithms depending on written text
    const lowerCode = code.toLowerCase();
    let isWrong = false;
    let message = "All tests passed successfully!";

    if (problem.id === "two-sum" && !lowerCode.includes("sum") && !lowerCode.includes("index") && !lowerCode.includes("for") && !lowerCode.includes("while")) {
      isWrong = true;
      message = "Double indexing check failed: Expected index matching loop structure.";
    } else if (problem.id === "lru-cache" && !lowerCode.includes("capacity") && !lowerCode.includes("map") && !lowerCode.includes("get") && !lowerCode.includes("put")) {
      isWrong = true;
      message = "Eviction lookup strategy failed: LRU eviction constraints violated.";
    }

    if (isWrong) {
      res.json({
        status: "WRONG ANSWER",
        message: message,
        xpGained: 0
      });
    } else {
      // Success! Add to gamified telemetry
      addXPToProfile(expGained);
      
      // Bonus streak increase!
      studentProfile.currentStreak += 1;
      if (studentProfile.currentStreak > studentProfile.highestStreak) {
        studentProfile.highestStreak = studentProfile.currentStreak;
      }

      res.json({
        status: "ACCEPTED",
        message: "Congrations! " + message,
        xpGained: expGained,
        currentProfile: studentProfile
      });
    }
  });

  // Recruitment drives lists
  app.get("/api/drives", (req, res) => {
    res.json(jobDrives);
  });

  // Apply for drives with custom GPA check!
  app.post("/api/drives/:id/apply", (req, res) => {
    const drive = jobDrives.find(d => d.id === req.params.id);
    if (!drive) {
      res.status(404).json({ error: "Recruitment drive not found." });
      return;
    }

    // Check GPA eligibility
    if (studentProfile.gpa < drive.minGPA) {
      res.status(400).json({
        error: "ELIGIBILITY_DENIED",
        message: `Application blocked. Your GPA (${studentProfile.gpa}) is below the required threshold of GPA ${drive.minGPA} specified by ${drive.companyName}.`
      });
      return;
    }

    // Change dynamic application status in list
    drive.status = "APPLIED";
    
    // Add XP as a motivation trigger for job drive exploration
    addXPToProfile(100);

    res.json({
      success: true,
      message: `Enrolled successfully to ${drive.companyName}'s recruitment track!`,
      updatedDrive: drive,
      currentProfile: studentProfile
    });
  });

  // Aptitude bank list
  app.get("/api/aptitude", (req, res) => {
    res.json(aptitudeQuestions);
  });

  // Submit aptitude answer (and reward XP correctly)
  app.post("/api/aptitude/:id/answer", (req, res) => {
    const { selectedIndex } = req.body;
    const question = aptitudeQuestions.find(q => q.id === req.params.id);

    if (!question) {
      res.status(404).json({ error: "Aptitude question not found." });
      return;
    }

    const isCorrect = selectedIndex === question.correctIndex;

    if (isCorrect) {
      // Reward XP for correct indexing
      addXPToProfile(50);
      
      res.json({
        correct: true,
        explanation: question.explanation,
        message: "Aptitude choice verified! +50 XP gained.",
        currentProfile: studentProfile
      });
    } else {
      res.json({
        correct: false,
        explanation: question.explanation,
        message: "Selection was incorrect. Analyze the structural logic below.",
        currentProfile: studentProfile
      });
    }
  });

  // --- VITE MIDDLEWARE CONFIGURATION ---

  async function setupFrontendAndListen() {
    if (process.env.NODE_ENV !== "production") {
      // Mount Vite dev server middleware dynamically
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
    } else {
      // Serve production static assets compiled inside dist
      const distPath = path.join(process.cwd(), "dist");
      app.use(express.static(distPath));
      app.get("*", (req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`PlacementPro AI server active at http://localhost:${PORT}`);
    });
  }

  // Only start the listener if we are running the file directly (not as a serverless function)
  if (!process.env.VERCEL) {
    setupFrontendAndListen().catch((err) => {
      console.error("FATAL: Failed to launch Express placement server:", err);
    });
  }

  export default app;
