import React, { useState } from 'react';
import { CheckCircle2, Lock, Unlock, ExternalLink, Search, Calendar, ChevronRight, Sparkles } from 'lucide-react';

// Organized Base Database with precise Week-Wise modules for 2, 4, and 6 Months
const BASE_DOMAIN_DATA = {
  "Frontend Development": {
    "2 months": [
      { 
        id: "fe-2m-w1", 
        week: "Week 1-2", 
        title: "HTML5 Semantic Structure & SEO Basics", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/html/html5_semantic_elements.asp",
        videos: [
          { title: "HTML5 Semantic Tags Tutorial", channel: "Web Dev Simplified", url: "https://www.youtube.com/watch?v=kGoSE3fV9CI" },
          { title: "SEO Guide for Web Developers", channel: "Ahrefs", url: "https://www.youtube.com/watch?v=DvwS7cV9mQ4" }
        ]
      },
      { 
        id: "fe-2m-w2", 
        week: "Week 3-4", 
        title: "CSS Responsive Layouts (Flexbox & Grid)", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/css/css_rwd_intro.asp",
        videos: [
          { title: "CSS Flexbox Crash Course", channel: "freeCodeCamp", url: "https://www.youtube.com/watch?v=fYq558cJ1p4" },
          { title: "Learn CSS Grid in 20 Minutes", channel: "Web Dev Simplified", url: "https://www.youtube.com/watch?v=rg7Fvvl3taU" }
        ]
      },
      { 
        id: "fe-2m-w3", 
        week: "Week 5-6", 
        title: "JavaScript DOM Manipulation & Events", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/dom-document-object-model/",
        videos: [
          { title: "JavaScript DOM Crash Course", channel: "Web Dev Simplified", url: "https://www.youtube.com/watch?v=y17RuWkWDN8" },
          { title: "DOM Event Listeners Tutorial", channel: "Programming with Mosh", url: "https://www.youtube.com/watch?v=y17RuWkWDN8" }
        ]
      },
      { 
        id: "fe-2m-w4", 
        week: "Week 7-8", 
        title: "Production Build Engines & Deployment Infrastructure", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/deployment-of-web-application/",
        videos: [
          { title: "Vite.js Tutorial for Beginners", channel: "Net Ninja", url: "https://www.youtube.com/watch?v=2-crBg61UpE" },
          { title: "How to Deploy a Frontend App", channel: "Traversy Media", url: "https://www.youtube.com/watch?v=2-crBg61UpE" }
        ]
      }
    ],
    "4 months": [
      { 
        id: "fe-4m-w1", 
        week: "Week 1-4", 
        title: "Advanced Semantic Layouts & Core SASS Engines", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/sass/",
        videos: [
          { title: "SASS Crash Course", channel: "Traversy Media", url: "https://www.youtube.com/watch?v=wz3384f3ns0" }
        ]
      },
      { 
        id: "fe-4m-w2", 
        week: "Week 5-8", 
        title: "JavaScript ES6+ Architecture & Asynchronous Promises", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/javascript-es6-features/",
        videos: [
          { title: "ES6 JavaScript Tutorial", channel: "freeCodeCamp", url: "https://www.youtube.com/watch?v=NCwa_xi0Uuc" },
          { title: "JavaScript Async/Await Tutorial", channel: "Web Dev Simplified", url: "https://www.youtube.com/watch?v=V_Kr9OSfDeU" }
        ]
      },
      { 
        id: "fe-4m-w3", 
        week: "Week 9-12", 
        title: "React.js Component Ecosystem & State Hooks", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/react/",
        videos: [
          { title: "React JS Full Course for Beginners", channel: "Programming with Mosh", url: "https://www.youtube.com/watch?v=SqcY0GlETPk" },
          { title: "React Hooks (useState, useEffect)", channel: "Net Ninja", url: "https://www.youtube.com/watch?v=dpw9EHDh2bM" }
        ]
      },
      { 
        id: "fe-4m-w4", 
        week: "Week 13-16", 
        title: "Global State Management (Redux Toolkit Ecosystem)", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/reactjs-redux-toolkit/",
        videos: [
          { title: "Redux Toolkit Tutorial", channel: "Dave Gray", url: "https://www.youtube.com/watch?v=Nqzdvn2tyvQ" }
        ]
      }
    ],
    "6 months": [
      { 
        id: "fe-6m-w1", 
        week: "Week 1-4", 
        title: "UI/UX Visual Design Systems & Tailwind Layout Integration", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/css/css3_flexbox.asp",
        videos: [
          { title: "Tailwind CSS Tutorial for Beginners", channel: "Net Ninja", url: "https://www.youtube.com/watch?v=lCxcTsOHr5Y" }
        ]
      },
      { 
        id: "fe-6m-w2", 
        week: "Week 5-8", 
        title: "JS Runtime Mechanics: Engine Closures & Event Loop", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/javascript-closures/",
        videos: [
          { title: "What the heck is the event loop anyway?", channel: "JSConf", url: "https://www.youtube.com/watch?v=8aGhZQkoFbQ" },
          { title: "JavaScript Closures Explained", channel: "Web Dev Simplified", url: "https://www.youtube.com/watch?v=3a0I8dB81VY" }
        ]
      },
      { 
        id: "fe-6m-w3", 
        week: "Week 9-12", 
        title: "React Router Implementation & Form Ecosystem Matrices", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/react/react_router.asp",
        videos: [
          { title: "React Router v6 Tutorial", channel: "Web Dev Simplified", url: "https://www.youtube.com/watch?v=Ul3y1LXxzdU" }
        ]
      },
      { 
        id: "fe-6m-w4", 
        week: "Week 13-16", 
        title: "Next.js Framework: Server Rendering SSR/SSG Layers", 
        source: "GeeksforGeeks", 
        url: "https://www.nextjs.org/",
        videos: [
          { title: "Next.js Full Course for Beginners", channel: "Dave Gray", url: "https://www.youtube.com/watch?v=ZjAqacIY_wM" }
        ]
      },
      { 
        id: "fe-6m-w5", 
        week: "Week 17-20", 
        title: "TypeScript Architecture & Enterprise Code Compile Guidelines", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/typescript/",
        videos: [
          { title: "TypeScript Tutorial for Beginners", channel: "Programming with Mosh", url: "https://www.youtube.com/watch?v=d56mG7DezGs" }
        ]
      },
      { 
        id: "fe-6m-w6", 
        week: "Week 21-24", 
        title: "Unit Framework Testing with Jest Configurations", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/unit-testing-software-testing/",
        videos: [
          { title: "Jest Testing Crash Course", channel: "Web Dev Simplified", url: "https://www.youtube.com/watch?v=FgnxcUQ5vho" }
        ]
      }
    ]
  },
  "Backend Development": {
    "2 months": [
      { 
        id: "be-2m-w1", 
        week: "Week 1-2", 
        title: "Node.js Environment Scope & Native Core Modules", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/node-js-introduction/",
        videos: [
          { title: "Node.js Tutorial for Beginners", channel: "Programming with Mosh", url: "https://www.youtube.com/watch?v=TlB_eWDSMt4" }
        ]
      },
      { 
        id: "be-2m-w2", 
        week: "Week 3-4", 
        title: "Express.js REST Routing Structures & Custom Middlewares", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/nodejs/nodejs_express.asp",
        videos: [
          { title: "Express.js Crash Course", channel: "Traversy Media", url: "https://www.youtube.com/watch?v=SccSCtHh5DE" }
        ]
      },
      { 
        id: "be-2m-w3", 
        week: "Week 5-6", 
        title: "SQL Database Foundations & Relational DB Structure", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/sql/",
        videos: [
          { title: "SQL Tutorial for Beginners", channel: "freeCodeCamp", url: "https://www.youtube.com/watch?v=HXTtJSqsPZc" }
        ]
      },
      { 
        id: "be-2m-w4", 
        week: "Week 7-8", 
        title: "API Authentication, Environment Security & Deployment", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/node-js-password-hashing-using-bcrypt/",
        videos: [
          { title: "Node.js JWT Authentication Tutorial", channel: "Web Dev Simplified", url: "https://www.youtube.com/watch?v=mbsmsi7l3r4" }
        ]
      }
    ],
    "4 months": [
      { 
        id: "be-4m-w1", 
        week: "Week 1-4", 
        title: "Structural API Protocols & REST Design Parameters", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/rest-api-introduction/",
        videos: [
          { title: "REST API Design Best Practices", channel: "Web Dev Simplified", url: "https://www.youtube.com/watch?v=-mN3VyJuCjM" }
        ]
      },
      { 
        id: "be-4m-w2", 
        week: "Week 5-8", 
        title: "NoSQL Modeling Strategies with Complex MongoDB Aggregations", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/mongodb/",
        videos: [
          { title: "MongoDB Complete Tutorial", channel: "Web Dev Simplified", url: "https://www.youtube.com/watch?v=ofme2o290Y4" }
        ]
      },
      { 
        id: "be-4m-w3", 
        week: "Week 9-12", 
        title: "Secure JSON Web Token (JWT) Cryptography Route Guards", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/jwt-authentication-with-node-js/",
        videos: [
          { title: "JWT Auth with Node.js & Express", channel: "Net Ninja", url: "https://www.youtube.com/watch?v=27KeYk-50HM" }
        ]
      },
      { 
        id: "be-4m-w4", 
        week: "Week 13-16", 
        title: "Advanced Node.js Scaling: Clustering & Background Workers", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/node-js-child-process/",
        videos: [
          { title: "Node.js Clustering Explained", channel: "Hussein Nasser", url: "https://www.youtube.com/watch?v=sh4OXI3G1QY" }
        ]
      }
    ],
    "6 months": [
      { 
        id: "be-6m-w1", 
        week: "Week 1-4", 
        title: "Advanced Database Architectures & Query Optimization", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/sql/",
        videos: [
          { title: "Database Query Optimization Guide", channel: "freeCodeCamp", url: "https://www.youtube.com/watch?v=HXTtJSqsPZc" }
        ]
      },
      { 
        id: "be-6m-w2", 
        week: "Week 5-8", 
        title: "Microservices Design & Distributed Message Queues (RabbitMQ/Kafka)", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/microservices-architecture/",
        videos: [
          { title: "Microservices RabbitMQ Tutorial", channel: "freeCodeCamp", url: "https://www.youtube.com/watch?v=scEDHsr3APg" }
        ]
      },
      { 
        id: "be-6m-w3", 
        week: "Week 9-12", 
        title: "Redis Distributed Caching Engine & High-Speed Session Storage", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/redis-index/",
        videos: [
          { title: "Redis Crash Course", channel: "Traversy Media", url: "https://www.youtube.com/watch?v=jgpVdJB2sKQ" }
        ]
      },
      { 
        id: "be-6m-w4", 
        week: "Week 13-16", 
        title: "Docker Containerization & Multi-Container Environments", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/docker-tutorial/",
        videos: [
          { title: "Docker Crash Course for Beginners", channel: "TechWorld with Nana", url: "https://www.youtube.com/watch?v=3c-iM_93gRA" }
        ]
      },
      { 
        id: "be-6m-w5", 
        week: "Week 17-20", 
        title: "Kubernetes Orchestration & Scalable Backend Deployments", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/kubernetes-tutorial/",
        videos: [
          { title: "Kubernetes Tutorial for Beginners", channel: "TechWorld with Nana", url: "https://www.youtube.com/watch?v=X48VuDVv0do" }
        ]
      },
      { 
        id: "be-6m-w6", 
        week: "Week 21-24", 
        title: "CI/CD Deployment Pipelines & Logging Frameworks (ELK Stack)", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/devops-cicd-pipeline/",
        videos: [
          { title: "CI/CD Pipeline Tutorial", channel: "TechWorld with Nana", url: "https://www.youtube.com/watch?v=scEDHsr3APg" }
        ]
      }
    ]
  }
};

// Fallback logic that fabricates precise Week-Wise content paths for any text searched
const generateWeeklyCustomRoadmap = (roleName: string, duration: string) => {
  const cleanRole = roleName.trim() || "Technology Specialization";
  const searchQ = encodeURIComponent(cleanRole);
  
  if (duration === "2 months") {
    return [
      { 
        id: "c-2m-w1", 
        week: "Week 1-2", 
        title: `${cleanRole} Fundamentals & Local Environment Assembly`, 
        source: "W3Schools", 
        url: "https://www.w3schools.com/",
        videos: [
          { title: `Learn ${cleanRole} Fundamentals`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=learn+${searchQ}+fundamentals+english` },
          { title: `Setup ${cleanRole} Development Environment`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=setup+${searchQ}+development+environment+english` }
        ]
      },
      { 
        id: "c-2m-w2", 
        week: "Week 3-4", 
        title: "Core Architecture Logic, Methods & Array Manipulations", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/",
        videos: [
          { title: `${cleanRole} Core Architecture`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=${searchQ}+architecture+logic+english` }
        ]
      },
      { 
        id: "c-2m-w3", 
        week: "Week 5-6", 
        title: "Connecting External Services, State Routing & APIs", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/",
        videos: [
          { title: `${cleanRole} API Integration`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=${searchQ}+apis+integration+english` }
        ]
      },
      { 
        id: "c-2m-w4", 
        week: "Week 7-8", 
        title: "Production Build Processes & Live Server Deployment", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/",
        videos: [
          { title: `How to Deploy ${cleanRole}`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=how+to+deploy+${searchQ}+english` }
        ]
      }
    ];
  } else if (duration === "4 months") {
    return [
      { 
        id: "c-4m-w1", 
        week: "Week 1-4", 
        title: `${cleanRole} Core Essentials & Framework Architecture Foundations`, 
        source: "W3Schools", 
        url: "https://www.w3schools.com/",
        videos: [
          { title: `Learn ${cleanRole} Frameworks`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=learn+${searchQ}+frameworks+english` }
        ]
      },
      { 
        id: "c-4m-w2", 
        week: "Week 5-8", 
        title: "Advanced Control Management, State Scoping & Functional Systems", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/",
        videos: [
          { title: `${cleanRole} Advanced Course`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=${searchQ}+advanced+tutorial+english` }
        ]
      },
      { 
        id: "c-4m-w3", 
        week: "Week 9-12", 
        title: "Database Configurations, API Integration & Safe Data Storage", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/",
        videos: [
          { title: `${cleanRole} Databases Guide`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=${searchQ}+database+configuration+english` }
        ]
      },
      { 
        id: "c-4m-w4", 
        week: "Week 13-16", 
        title: "Comprehensive Code Testing, Optimization & Deployment Execution", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/",
        videos: [
          { title: `${cleanRole} Testing & Optimization`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=${searchQ}+testing+optimization+english` }
        ]
      }
    ];
  } else {
    return [
      { 
        id: "c-6m-w1", 
        week: "Week 1-4", 
        title: `${cleanRole} System Preliminaries & Toolchain Configurations`, 
        source: "W3Schools", 
        url: "https://www.w3schools.com/",
        videos: [
          { title: `Learn ${cleanRole} Tools`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=learn+${searchQ}+tools+toolchain+english` }
        ]
      },
      { 
        id: "c-6m-w2", 
        week: "Week 5-8", 
        title: "Advanced Patterns, Structural Integrity & Code Refactoring Models", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/",
        videos: [
          { title: `${cleanRole} Design Patterns`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=${searchQ}+design+patterns+english` }
        ]
      },
      { 
        id: "c-6m-w3", 
        week: "Week 9-12", 
        title: "Database Architecture, Complex Queries & Resource Memory Limits", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/",
        videos: [
          { title: `${cleanRole} DB Architecture`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=${searchQ}+database+architecture+english` }
        ]
      },
      { 
        id: "c-6m-w4", 
        week: "Week 13-16", 
        title: "Distributed Engineering Ecosystems & Multi-Thread Execution Paths", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/",
        videos: [
          { title: `Distributed ${cleanRole} Systems`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=distributed+${searchQ}+systems+english` }
        ]
      },
      { 
        id: "c-6m-w5", 
        week: "Week 17-20", 
        title: "Secured Token Encryption Rules & Authentication Flow Control", 
        source: "W3Schools", 
        url: "https://www.w3schools.com/",
        videos: [
          { title: `${cleanRole} Security & Encryption`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=${searchQ}+security+encryption+authentication+english` }
        ]
      },
      { 
        id: "c-6m-w6", 
        week: "Week 21-24", 
        title: "Cloud Integration Pipelines, Micro-Services & Final Live Production Launch", 
        source: "GeeksforGeeks", 
        url: "https://www.geeksforgeeks.org/",
        videos: [
          { title: `Deploying ${cleanRole} to Cloud`, channel: "YouTube Search", url: `https://www.youtube.com/results?search_query=deploy+${searchQ}+to+cloud+kubernetes+english` }
        ]
      }
    ];
  }
};

export default function MockInterviews() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("Frontend Development");
  const [selectedDuration, setSelectedDuration] = useState("4 months");
  const [activeModuleId, setActiveModuleId] = useState(null);
  const [completedModules, setCompletedModules] = useState(() => {
    try {
      const saved = localStorage.getItem("placementpro_completed_modules");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const regularMatches = Object.keys(BASE_DOMAIN_DATA).filter(domain =>
    domain.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const exactMatchExists = Object.keys(BASE_DOMAIN_DATA).some(
    domain => domain.toLowerCase() === searchQuery.toLowerCase().trim()
  );
  
  const showCustomOption = searchQuery.trim().length > 0 && !exactMatchExists;

  // Resolves the correct course array based on chosen domain and timeline plan
  let activeModulesList = [];
  if (BASE_DOMAIN_DATA[selectedDomain]) {
    activeModulesList = BASE_DOMAIN_DATA[selectedDomain][selectedDuration] || [];
  } else {
    activeModulesList = generateWeeklyCustomRoadmap(selectedDomain, selectedDuration);
  }

  const handleModuleClick = (module, index) => {
    // Lock Guard Rule: Ensure the previous week block is marked complete
    if (index > 0) {
      const previousModuleId = activeModulesList[index - 1].id;
      if (!completedModules[previousModuleId]) {
        alert(`🔒 Progress Blocked: Complete ${activeModulesList[index - 1].week} first!`);
        return;
      }
    }
    
    setActiveModuleId(module.id);
    window.open(module.url, '_blank');
  };

  const handleMarkAsComplete = (moduleId) => {
    const updated = {
      ...completedModules,
      [moduleId]: true
    };
    setCompletedModules(updated);
    try {
      localStorage.setItem("placementpro_completed_modules", JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save module status to localStorage", e);
    }
    setActiveModuleId(null);
  };

  const handleRestartModule = (moduleId) => {
    if (window.confirm("Are you sure you want to restart this module? This will reset its completion status.")) {
      const updated = { ...completedModules };
      delete updated[moduleId];
      setCompletedModules(updated);
      try {
        localStorage.setItem("placementpro_completed_modules", JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save module status to localStorage", e);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#080b11] text-gray-200 p-6 flex flex-col items-center">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT HUB: Search Filters & Plan Configuration */}
        <div className="lg:col-span-1 space-y-4">
          
          {/* Discovery Card */}
          <div className="bg-[#0f141c] border border-gray-800 rounded-xl p-4 shadow-xl">
            <h2 className="text-sm font-bold text-gray-100 mb-3 flex items-center gap-2 tracking-wide uppercase">
              <Search size={16} className="text-purple-400" /> Discover Path
            </h2>
            <input
              type="text"
              placeholder="Search domain (e.g. data science)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#161c26] text-xs text-white rounded-lg px-3 py-2.5 border border-gray-700/60 focus:outline-none focus:border-purple-500 transition-all placeholder-gray-500"
            />
            
            <div className="mt-3 space-y-1.5 max-h-44 overflow-y-auto pr-1">
              {regularMatches.map(domain => (
                <button
                  key={domain}
                  onClick={() => { setSelectedDomain(domain); setActiveModuleId(null); }}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg transition-all flex items-center justify-between font-medium
                    ${selectedDomain === domain ? 'bg-purple-600 text-white' : 'bg-[#141a24] text-gray-400 hover:text-white hover:bg-[#1b2330]'}`}
                >
                  {domain.toLowerCase()} <ChevronRight size={12} />
                </button>
              ))}

              {showCustomOption && (
                <button
                  onClick={() => { setSelectedDomain(searchQuery); setActiveModuleId(null); }}
                  className="w-full text-left text-xs px-3 py-2 rounded-lg border border-dashed border-purple-500/30 bg-purple-950/10 text-purple-300 hover:bg-purple-950/20 transition-all flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <Sparkles size={12} className="text-purple-400 animate-pulse flex-shrink-0" />
                    Generate track for "{searchQuery}"
                  </span>
                  <ChevronRight size={12} className="flex-shrink-0" />
                </button>
              )}
            </div>
          </div>

          {/* Plan Duration Card */}
          <div className="bg-[#0f141c] border border-gray-800 rounded-xl p-4 shadow-xl">
            <h2 className="text-sm font-bold text-gray-100 mb-2 flex items-center gap-2 tracking-wide uppercase">
              <Calendar size={16} className="text-blue-400" /> Choose Study Plan
            </h2>
            <p className="text-[11px] text-gray-500 mb-3">Re-allocates targets into structural week timelines:</p>
            <div className="grid grid-cols-3 gap-2">
              {["2 months", "4 months", "6 months"].map((duration) => (
                <button
                  key={duration}
                  onClick={() => { setSelectedDuration(duration); setActiveModuleId(null); }}
                  className={`py-2 text-[11px] font-bold rounded-lg border transition-all text-center uppercase tracking-wider
                    ${selectedDuration === duration 
                      ? 'bg-blue-600/10 text-blue-400 border-blue-500/80 shadow-md shadow-blue-900/10' 
                      : 'bg-[#141a24] text-gray-400 border-transparent hover:border-gray-700'}`}
                >
                  {duration}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT STREAM: Course Weeks Timeline */}
        <div className="lg:col-span-2">
          <div className="bg-[#0f141c] border border-gray-800 rounded-xl p-5 shadow-2xl">
            
            <div className="border-b border-gray-800/80 pb-4 mb-5">
              <span className="text-[10px] font-bold tracking-widest text-purple-400 uppercase">Target Blueprint</span>
              <h1 className="text-xl font-black text-white mt-0.5 tracking-tight">{selectedDomain.toLowerCase()}</h1>
              <p className="text-xs text-gray-400 mt-0.5">
                Accelerated Timeline: <span className="text-blue-400 font-semibold">{selectedDuration} Track</span>
              </p>
            </div>

            {/* Render Path Elements */}
            <div className="space-y-4 relative before:absolute before:left-[17px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gray-800/60">
              {activeModulesList.map((module, index) => {
                const isCompleted = !!completedModules[module.id];
                const isLocked = index > 0 && !completedModules[activeModulesList[index - 1].id];
                const isLearning = activeModuleId === module.id;

                return (
                  <div 
                    key={module.id}
                    className={`relative flex gap-4 p-4 rounded-xl border transition-all
                      ${isLocked ? 'bg-[#0a0d14]/40 border-gray-900/60 opacity-40' : 'bg-[#131924] border-gray-800'}
                      ${isLearning ? 'ring-1 ring-purple-500 border-transparent' : ''}
                    `}
                  >
                    {/* Progression Indicators */}
                    <div className="z-10 bg-[#0f141c] rounded-full p-1 h-7 w-7 flex items-center justify-center border border-gray-800 flex-shrink-0 mt-0.5">
                      {isCompleted ? (
                        <CheckCircle2 className="text-emerald-400" size={16} />
                      ) : isLocked ? (
                        <Lock className="text-gray-600" size={14} />
                      ) : (
                        <Unlock className="text-yellow-500" size={14} />
                      )}
                    </div>

                    {/* Metadata Context Body */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div>
                          <span className="text-[9px] font-extrabold text-purple-400 uppercase tracking-widest bg-purple-950/40 border border-purple-900/30 px-1.5 py-0.5 rounded">
                            {module.week}
                          </span>
                          <h3 className="font-bold text-gray-200 text-sm mt-2 leading-tight">{module.title}</h3>
                        </div>

                        <button
                          disabled={isLocked}
                          onClick={() => handleModuleClick(module, index)}
                          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold tracking-wide transition-all whitespace-nowrap self-start
                            ${isLocked 
                              ? 'bg-gray-800/40 text-gray-600 cursor-not-allowed' 
                              : 'bg-[#1b2333] text-blue-400 border border-gray-700/60 hover:bg-[#222d42] hover:text-blue-300'}`}
                        >
                          Study on {module.source} <ExternalLink size={10} />
                        </button>
                      </div>

                      {/* YouTube video lectures section */}
                      {!isLocked && module.videos && module.videos.length > 0 && (
                        <div className="mt-4.5 space-y-2 border-t border-gray-800/60 pt-4">
                          <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-1">
                            🎥 Recommended Video Lectures (English)
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {module.videos.map((vid: any, vIdx: number) => {
                              const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(vid.title + " " + vid.channel + " english")}`;
                              return (
                                <a
                                  key={vIdx}
                                  href={searchUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-3 p-2.5 bg-[#1b2333]/30 hover:bg-[#1b2333]/60 border border-gray-800 hover:border-red-500/25 rounded-xl transition-all group cursor-pointer"
                                >
                                  <div className="h-7 w-7 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-colors shrink-0">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                                      <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.52 3.5 12 3.5 12 3.5s-7.52 0-9.388.555A3.002 3.002 0 0 0 .503 6.163C0 8.038 0 12 0 12s0 3.962.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.48 20.5 12 20.5 12 20.5s7.52 0 9.388-.555a3.003 3.003 0 0 0 2.11-2.108C24 15.962 24 12 24 12s0-3.962-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                                    </svg>
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-[11px] font-bold text-gray-200 truncate group-hover:text-white transition-colors">{vid.title}</p>
                                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-wider mt-0.5">{vid.channel}</p>
                                  </div>
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Course Completion Logic Control Strip */}
                      {!isLocked && (
                        <div className="mt-4 flex items-center justify-between border-t border-gray-800/50 pt-2.5">
                          <div className="text-[11px] text-gray-400">
                            Status: {isCompleted ? (
                              <span className="text-emerald-400 font-bold bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-900/30">Completed</span>
                            ) : isLearning ? (
                              <span className="text-amber-400 font-bold animate-pulse">Learning...</span>
                            ) : (
                              <span className="text-yellow-500 font-medium">Ready to Start</span>
                            )}
                          </div>

                          <div className="flex gap-2">
                            {isCompleted && (
                              <button
                                onClick={() => handleRestartModule(module.id)}
                                className="px-2.5 py-1 bg-red-950/40 hover:bg-red-900/40 border border-red-800/40 text-red-400 text-[11px] font-bold rounded-md transition-all"
                              >
                                Restart Module
                              </button>
                            )}
                            {!isCompleted && (
                              <button
                                onClick={() => handleMarkAsComplete(module.id)}
                                className="px-3 py-1 bg-purple-600 hover:bg-purple-500 active:bg-purple-700 text-white text-[11px] font-bold rounded-md transition-all shadow-md shadow-purple-900/20"
                              >
                                Mark as Complete
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}