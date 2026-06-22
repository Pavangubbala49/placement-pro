import React, { useState } from 'react';

interface JobDrive {
  id: string;
  company: string;
  role: string;
  salary: string;
  location: string;
  deadline: string;
  minGpa: number;
  description: string;
  branches: string[];
  logo: string;
  platform: 'LinkedIn' | 'Naukri' | 'Indeed' | 'Internshala';
  platformUrl: string;
  platformColor: string;
  experience: string;
}

// Global Job Pool featuring 50 fresh-graduate friendly drives (0 Years Experience Required)
const JOB_POOL: JobDrive[] = [
  {
    id: 'job-1',
    company: 'Google',
    role: 'Associate Software Engineer - Cloud Platform',
    salary: '35 LPA',
    location: 'Bangalore, India',
    deadline: '2026-08-30',
    minGpa: 8.5,
    description: 'Fresh graduate engineering role. Work on core infrastructure cloud APIs. Requires understanding of basic algorithms and any OO language (Java, C++, or Go). No prior experience required.',
    branches: ['Computer Science', 'Information Technology', 'Electronics'],
    logo: '🌐',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-2',
    company: 'Microsoft',
    role: 'Software Engineer Apprentice - Azure AI',
    salary: '28 LPA',
    location: 'Hyderabad, India',
    deadline: '2026-07-25',
    minGpa: 7.5,
    description: 'Apprenticeship track built for entry-level developers. Support components inside Azure data pipelines using TypeScript and Node.js. Comprehensive training provided.',
    branches: ['Computer Science', 'Information Technology', 'AI/ML'],
    logo: '💻',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-3',
    company: 'Vercel',
    role: 'Junior UI Engineer - Frontend Systems',
    salary: '22 LPA',
    location: 'Remote (India)',
    deadline: '2026-09-15',
    minGpa: 6.5,
    description: 'Help build accessible web modules. Solid grasp of HTML5, CSS layout mechanics, and foundational React hooks. Fresh open-source contributions are a massive plus.',
    branches: ['Computer Science', 'Electrical', 'Information Technology'],
    logo: '▲',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-4',
    company: 'Stripe',
    role: 'Security Engineering Analyst (Trainee)',
    salary: '30 LPA',
    location: 'Bangalore, India',
    deadline: '2026-07-18',
    minGpa: 8.0,
    description: 'Entry-level security triage track. Scan codebase repositories for vulnerable dependencies, review security alerts, and run static analyzer tests.',
    branches: ['Computer Science', 'Information Technology'],
    logo: '💳',
    platform: 'Internshala',
    platformUrl: 'https://internshala.com',
    platformColor: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-5',
    company: 'Amazon',
    role: 'Graduate Data Engineer',
    salary: '24 LPA',
    location: 'Chennai, India',
    deadline: '2026-08-10',
    minGpa: 7.0,
    description: 'Write simple SQL data aggregations and monitor relational ETL workflows under the cloud analytics division. Deep scripting knowledge not mandatory.',
    branches: ['Computer Science', 'Information Technology', 'Data Science'],
    logo: '📦',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-6',
    company: 'Netflix',
    role: 'Operations Technical Support Associate',
    salary: '20 LPA',
    location: 'Mumbai, India',
    deadline: '2026-08-05',
    minGpa: 7.0,
    description: 'Monitor server dashboards, log application tracking metrics, and alert core deployment engineers if CDN threshold bounds drop. Great stepping stone role.',
    branches: ['Computer Science', 'Electronics', 'Information Technology'],
    logo: '🎬',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-7',
    company: 'Tata Consultancy Services (TCS)',
    role: 'System Engineer Trainee (Ninja)',
    salary: '4.5 LPA',
    location: 'Pune, India',
    deadline: '2026-09-30',
    minGpa: 6.0,
    description: 'Mass hiring drive for fresh graduates. Structured onboarding training covering enterprise database fundamentals, Java spring-boot, or dot-net services.',
    branches: ['All Engineering Branches'],
    logo: '⚙️',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-8',
    company: 'Infosys',
    role: 'Systems Engineer - Fresh Graduate Track',
    salary: '5.0 LPA',
    location: 'Mysore, India',
    deadline: '2026-10-15',
    minGpa: 6.0,
    description: 'Join the world-renowned training program at the Mysore campus. Learn full-stack cloud application frameworks from scratch. Zero experience required.',
    branches: ['All Engineering Branches'],
    logo: '🔷',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-9',
    company: 'Wipro',
    role: 'Elite Project Engineer',
    salary: '4.8 LPA',
    location: 'Coimbatore, India',
    deadline: '2026-09-20',
    minGpa: 6.0,
    description: 'National talent hunt program for engineering pass-outs. Entry level application testing, manual QA validation scripting, and platform maintenance assistance.',
    branches: ['All Engineering Branches'],
    logo: '🌐',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-10',
    company: 'Cognizant',
    role: 'GenC Programmer Analyst Trainee',
    salary: '5.5 LPA',
    location: 'Kolkata, India',
    deadline: '2026-10-01',
    minGpa: 6.5,
    description: 'Tailored specifically for fresh college out-graduates. Learn modern tech frameworks like React, Node.js, and cloud native integrations via mentorship projects.',
    branches: ['Computer Science', 'Information Technology', 'Electronics'],
    logo: '🧩',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-11',
    company: 'Capgemini',
    role: 'Analyst - Fresher Intake Program',
    salary: '4.2 LPA',
    location: 'Mumbai, India',
    deadline: '2026-08-25',
    minGpa: 6.0,
    description: 'Assisting standard software product life-cycle stages. Testing web deliverables, logging configuration errors, and editing functional user guides.',
    branches: ['All Engineering Branches'],
    logo: '⚜️',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-12',
    company: 'Accenture',
    role: 'Associate Software Engineer',
    salary: '6.5 LPA',
    location: 'Gurgaon, India',
    deadline: '2026-09-12',
    minGpa: 6.5,
    description: 'Develop technical configurations inside microservices pipelines. Training focuses on DevOps setups, Agile structures, and Cloud foundations.',
    branches: ['All Engineering Branches'],
    logo: '❯',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-13',
    company: 'HCLTech',
    role: 'Graduate Engineer Trainee',
    salary: '4.0 LPA',
    location: 'Noida, India',
    deadline: '2026-08-19',
    minGpa: 6.0,
    description: 'Infrastructure management trainee track. Learn basic Unix administration, automated shell scripts, and corporate data backup monitoring steps.',
    branches: ['All Engineering Branches'],
    logo: '🏢',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-14',
    company: 'Flipkart',
    role: 'Junior Operations Analyst',
    salary: '12 LPA',
    location: 'Bangalore, India',
    deadline: '2026-07-29',
    minGpa: 7.0,
    description: 'Freshers hiring under logistics optimization. Run basic Excel scripts and internal reporting sheets to catch supply-chain blockages.',
    branches: ['Computer Science', 'Information Technology', 'Mechanical'],
    logo: '🛒',
    platform: 'Internshala',
    platformUrl: 'https://internshala.com',
    platformColor: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-15',
    company: 'PhonePe',
    role: 'QA Automation Support Graduate',
    salary: '16 LPA',
    location: 'Pune, India',
    deadline: '2026-08-11',
    minGpa: 7.5,
    description: 'Execute automated regression testing matrices for mobile payment apps. Basic awareness of Python syntax or Selenium packages is satisfactory.',
    branches: ['Computer Science', 'Information Technology', 'Electronics'],
    logo: '🟣',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-16',
    company: 'Razorpay',
    role: 'Frontend Support Developer - Intern',
    salary: '10 LPA',
    location: 'Remote',
    deadline: '2026-07-15',
    minGpa: 6.5,
    description: 'Fix minor component interface styling glitches and update API authorization text fields under corporate payment checkout blocks using pure CSS/HTML.',
    branches: ['Computer Science', 'Information Technology'],
    logo: '💳',
    platform: 'Internshala',
    platformUrl: 'https://internshala.com',
    platformColor: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-17',
    company: 'Zomato',
    role: 'Data Aggregator Associate',
    salary: '8 LPA',
    location: 'Gurgaon, India',
    deadline: '2026-08-03',
    minGpa: 6.0,
    description: 'Scrape, catalog, and tidy metadata entries regarding vendor operational schedules and geofenced map coordinates. Clean structured data reporting.',
    branches: ['All Engineering Branches'],
    logo: '🍅',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-18',
    company: 'Swiggy',
    role: 'Junior Performance Analyst',
    salary: '9 LPA',
    location: 'Bangalore, India',
    deadline: '2026-07-22',
    minGpa: 6.5,
    description: 'Track ongoing runtime crash logs across regional cluster operations and dump telemetry summaries into charts for review by principal managers.',
    branches: ['Computer Science', 'Information Technology', 'Electrical'],
    logo: '🧡',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-19',
    company: 'Paytm',
    role: 'Technical Integration Intern',
    salary: '7 LPA',
    location: 'Noida, India',
    deadline: '2026-08-14',
    minGpa: 6.0,
    description: 'Guide new small merchant configurations during online payment onboarding. Involves verifying simple webhook pings and curl command test blocks.',
    branches: ['Computer Science', 'Information Technology', 'Electronics'],
    logo: '🔵',
    platform: 'Internshala',
    platformUrl: 'https://internshala.com',
    platformColor: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-20',
    company: 'Ola Cabs',
    role: 'Embedded Firmware Apprentice',
    salary: '11 LPA',
    location: 'Bangalore, India',
    deadline: '2026-08-28',
    minGpa: 7.0,
    description: 'Work alongside battery telemetry units in EV plants. Read register arrays via basic C scripting. Comprehensive electrical lab safety layout training provided.',
    branches: ['Electronics', 'Electrical', 'Instrumentation'],
    logo: '🚖',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-21',
    company: 'Uber',
    role: 'Operations Engine Support Trainee',
    salary: '18 LPA',
    location: 'Hyderabad, India',
    deadline: '2026-07-31',
    minGpa: 8.0,
    description: 'Help manage routing query overrides during peak service traffic times. Basic understanding of maps API parameters and database lookup commands expected.',
    branches: ['Computer Science', 'Information Technology'],
    logo: '⬛',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-22',
    company: 'Cred',
    role: 'UI Styling Intern',
    salary: '14 LPA',
    location: 'Bangalore, India',
    deadline: '2026-08-08',
    minGpa: 7.0,
    description: 'Fresher position focusing on pixel-perfect layouts. Implement custom micro-animations with CSS keyframes and clean theme configurations inside internal setups.',
    branches: ['Computer Science', 'Information Technology', 'Design'],
    logo: '🪙',
    platform: 'Internshala',
    platformUrl: 'https://internshala.com',
    platformColor: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-23',
    company: 'Freshworks',
    role: 'Junior Customer Success Developer',
    salary: '8.5 LPA',
    location: 'Chennai, India',
    deadline: '2026-09-05',
    minGpa: 6.5,
    description: 'Help clients setup custom SaaS helpdesk widget forms. Requires elementary familiarity with JavaScript callbacks, CSS overrides, and basic HTML markup structures.',
    branches: ['All Engineering Branches'],
    logo: '🍃',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-24',
    company: 'Zoho Corporation',
    role: 'Project Associate - Core Products',
    salary: '7.2 LPA',
    location: 'Tenkasi, India',
    deadline: '2026-10-10',
    minGpa: 6.0,
    description: 'Fresh engineering hiring block. Work on standalone application routines. Training covers low-level custom database scripting and proprietary web tools.',
    branches: ['All Engineering Branches'],
    logo: '🚀',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-25',
    company: 'Dell Technologies',
    role: 'Technical Technical Support Engineer I',
    salary: '6.8 LPA',
    location: 'Bangalore, India',
    deadline: '2026-09-18',
    minGpa: 6.5,
    description: 'Troubleshoot network connectivity protocols, host configurations, and base storage operating system alerts for enterprise buyers. Full infrastructure training.',
    branches: ['Computer Science', 'Information Technology', 'Electronics'],
    logo: '💻',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-26',
    company: 'HP Inc.',
    role: 'Junior Firmware Firmware Tester',
    salary: '7.5 LPA',
    location: 'Bangalore, India',
    deadline: '2026-08-24',
    minGpa: 6.5,
    description: 'Run automated hardware verification test beds on new printing peripherals. Review text output logs and file reports regarding sensor error codes.',
    branches: ['Electronics', 'Electrical', 'Computer Science'],
    logo: '🖨️',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-27',
    company: 'Cisco',
    role: 'Network Engineer Consulting Apprentice',
    salary: '15 LPA',
    location: 'Bangalore, India',
    deadline: '2026-07-27',
    minGpa: 7.5,
    description: 'Learn enterprise packet routing setup protocols, hardware configuration parameters, and firewall subnetting layouts. Complete corporate sponsorship track.',
    branches: ['Computer Science', 'Information Technology', 'Electronics'],
    logo: '🌐',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-28',
    company: 'Intel',
    role: 'Graduate Silicon Validation Trainee',
    salary: '19 LPA',
    location: 'Bangalore, India',
    deadline: '2026-08-16',
    minGpa: 8.0,
    description: 'Freshers logic design position. Review test execution simulations on digital chip components using fundamental Verilog or VHDL logic structures.',
    branches: ['Electronics', 'Electrical', 'Telecommunication'],
    logo: '🔬',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-29',
    company: 'Oracle',
    role: 'Junior Database Support Associate',
    salary: '9.8 LPA',
    location: 'Hyderabad, India',
    deadline: '2026-08-22',
    minGpa: 7.0,
    description: 'Monitor automated cloud relational cluster alerts, follow standard operating manuals to restart indexing queues, and escalate lock conflicts.',
    branches: ['Computer Science', 'Information Technology'],
    logo: '🟥',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-30',
    company: 'Salesforce',
    role: 'Technical Platform Trainee',
    salary: '21 LPA',
    location: 'Hyderabad, India',
    deadline: '2026-07-19',
    minGpa: 8.0,
    description: 'Entry position centered on building specialized client workflow applications using proprietary cloud builders. Zero operational background requested.',
    branches: ['Computer Science', 'Information Technology'],
    logo: '☁️',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-31',
    company: 'Adobe',
    role: 'Quality Assurance Analyst (Freshers)',
    salary: '16 LPA',
    location: 'Noida, India',
    deadline: '2026-08-09',
    minGpa: 7.5,
    description: 'Conduct black-box UI interaction testing across modern layout tools. Document navigation errors, record workflow friction logs, and report rendering delays.',
    branches: ['Computer Science', 'Information Technology', 'Electronics'],
    logo: '🔺',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-32',
    company: 'Byju\'s',
    role: 'Junior Content Content Developer',
    salary: '5.2 LPA',
    location: 'Bangalore, India',
    deadline: '2026-09-14',
    minGpa: 6.0,
    description: 'Formulate basic mathematical test blocks and visual problem explanations for online study packages. No experience required; subject testing applies.',
    branches: ['All Engineering Branches'],
    logo: '📝',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-33',
    company: 'Unacademy',
    role: 'Technical Stream Coordinator',
    salary: '4.8 LPA',
    location: 'Remote',
    deadline: '2026-08-04',
    minGpa: 6.0,
    description: 'Ensure smooth live class execution, initialize web streaming channels, resolve teacher device driver hitches, and monitor active chat moderation parameters.',
    branches: ['All Engineering Branches'],
    logo: '🟢',
    platform: 'Internshala',
    platformUrl: 'https://internshala.com',
    platformColor: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-34',
    company: 'Blinkit',
    role: 'Inventory Data Entry Intern',
    salary: '4.0 LPA',
    location: 'Gurgaon, India',
    deadline: '2026-07-12',
    minGpa: 6.0,
    description: 'Audit item description strings, structure SKU category codes, and keep stock level reporting dashboards in harmony. Elementary spreadsheet skill required.',
    branches: ['All Engineering Branches'],
    logo: '💛',
    platform: 'Internshala',
    platformUrl: 'https://internshala.com',
    platformColor: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-35',
    company: 'Zepto',
    role: 'Supply Chain Analytics Trainee',
    salary: '6.5 LPA',
    location: 'Mumbai, India',
    deadline: '2026-07-26',
    minGpa: 6.5,
    description: 'Examine dispatch time metrics across specific storage centers. Generate charts detailing late order triggers to fine-tune operations.',
    branches: ['All Engineering Branches'],
    logo: '⚡',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-36',
    company: 'Inmobi',
    role: 'Ad-Server Telemetry Intern',
    salary: '9.0 LPA',
    location: 'Bangalore, India',
    deadline: '2026-08-07',
    minGpa: 7.0,
    description: 'Fresh graduate internship focus. Audit click redirection latency summaries and inspect simple JSON package records for faulty tracker pixel tags.',
    branches: ['Computer Science', 'Information Technology'],
    logo: '📱',
    platform: 'Internshala',
    platformUrl: 'https://internshala.com',
    platformColor: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-37',
    company: 'Jio Platforms',
    role: 'Graduate Network Engineering Trainee',
    salary: '6.0 LPA',
    location: 'Navi Mumbai, India',
    deadline: '2026-09-11',
    minGpa: 6.5,
    description: 'Assist structural rollouts of base station connectivity setups. Basic knowledge of IP routing parameters and transmission line concepts is adequate.',
    branches: ['Electronics', 'Telecommunication', 'Electrical'],
    logo: '🔴',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-38',
    company: 'Airtel Digital',
    role: 'Cloud Operations Support',
    salary: '8.0 LPA',
    location: 'Gurgaon, India',
    deadline: '2026-08-20',
    minGpa: 7.0,
    description: 'Assist operations engineers in observing server load trend charts, managing static assets on S3 buckets, and filing cloud resource scaling tickets.',
    branches: ['Computer Science', 'Information Technology', 'Electronics'],
    logo: '🔴',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-39',
    company: 'Tech Mahindra',
    role: 'Associate Software Engineer - Trainee',
    salary: '4.0 LPA',
    location: 'Hyderabad, India',
    deadline: '2026-09-24',
    minGpa: 6.0,
    description: 'Freshers program. Training encompasses legacy migration patterns, database cleaning sweeps, and enterprise application validation models.',
    branches: ['All Engineering Branches'],
    logo: '⚙️',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-40',
    company: 'LTI-Mindtree',
    role: 'Graduate Engineer Analyst',
    salary: '5.2 LPA',
    location: 'Chennai, India',
    deadline: '2026-10-05',
    minGpa: 6.0,
    description: 'Join corporate functional teams in scripting simple business logic routines using standard .NET or Java pipelines. No previous projects required.',
    branches: ['All Engineering Branches'],
    logo: '🔷',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-41',
    company: 'EPAM Systems',
    role: 'Junior Testing Engineer',
    salary: '6.5 LPA',
    location: 'Hyderabad, India',
    deadline: '2026-09-08',
    minGpa: 6.5,
    description: 'Write simple functional system verification scripts using Java or Python. Review interface elements against target architectural rule outlines.',
    branches: ['Computer Science', 'Information Technology', 'Electronics'],
    logo: '🧬',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-42',
    company: 'CGI Inc.',
    role: 'Technical Analyst - Entry Level',
    salary: '5.0 LPA',
    location: 'Bangalore, India',
    deadline: '2026-08-17',
    minGpa: 6.0,
    description: 'Basic log analysis position. Track application system dump sheets to map intermittent connection drop errors. Clear instructions and guidelines provided.',
    branches: ['All Engineering Branches'],
    logo: '🏢',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-43',
    company: 'Mphasis',
    role: 'Application Development Trainee',
    salary: '4.5 LPA',
    location: 'Pune, India',
    deadline: '2026-09-19',
    minGpa: 6.0,
    description: 'Fresh graduate training drive focusing on modern layout scripts, introductory SQL setups, and software lifecycle principles.',
    branches: ['All Engineering Branches'],
    logo: '🌐',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-44',
    company: 'Groww',
    role: 'Operations Technical Intern',
    salary: '8.0 LPA',
    location: 'Bangalore, India',
    deadline: '2026-07-21',
    minGpa: 6.5,
    description: 'Review incoming client documentation filing states, verify payload records against backend system tables, and catalog parsing failures.',
    branches: ['All Engineering Branches'],
    logo: '📈',
    platform: 'Internshala',
    platformUrl: 'https://internshala.com',
    platformColor: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-45',
    company: 'Upstox',
    role: 'System Compliance Support Analyst',
    salary: '7.5 LPA',
    location: 'Mumbai, India',
    deadline: '2026-07-24',
    minGpa: 6.5,
    description: 'Verify tracking records of server system reboots against regulatory security calendars. Regular spreadsheet updating task for fresh graduates.',
    branches: ['All Engineering Branches'],
    logo: '📉',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-46',
    company: 'Zerodha',
    role: 'Junior Technical Documentation Writer',
    salary: '10 LPA',
    location: 'Bangalore, India',
    deadline: '2026-08-02',
    minGpa: 7.0,
    description: 'Translate simple backend API code structural comments into markdown instruction sheets for third-party platform configuration engineers.',
    branches: ['Computer Science', 'Information Technology', 'Electronics'],
    logo: '🪁',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-47',
    company: 'Nykaa',
    role: 'Catalog Interface Coordinator',
    salary: '5.8 LPA',
    location: 'Mumbai, India',
    deadline: '2026-08-12',
    minGpa: 6.0,
    description: 'Check image render tags, confirm price display cells map perfectly inside promotional layouts, and flag broken asset links.',
    branches: ['All Engineering Branches'],
    logo: '💄',
    platform: 'Indeed',
    platformUrl: 'https://www.indeed.com',
    platformColor: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-48',
    company: 'Myntra',
    role: 'UI Validation Assistant',
    salary: '9.5 LPA',
    location: 'Bangalore, India',
    deadline: '2026-07-28',
    minGpa: 6.5,
    description: 'Fresh graduate slot. Manually traverse cross-browser styling rendering variations to record interface clipping anomalies on responsive mobile devices.',
    branches: ['Computer Science', 'Information Technology', 'Design'],
    logo: '🛍️',
    platform: 'LinkedIn',
    platformUrl: 'https://www.linkedin.com/jobs',
    platformColor: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-49',
    company: 'Urban Company',
    role: 'Service Telemetry Associate',
    salary: '6.0 LPA',
    location: 'Gurgaon, India',
    deadline: '2026-08-15',
    minGpa: 6.0,
    description: 'Organize raw operational feedback scores, apply statistical chart filters, and summarize common platform friction points into clean review decks.',
    branches: ['All Engineering Branches'],
    logo: '🏠',
    platform: 'Internshala',
    platformUrl: 'https://internshala.com',
    platformColor: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
    experience: '0 Years (Freshers)'
  },
  {
    id: 'job-50',
    company: 'Delhivery',
    role: 'Logistics Routing Trainee',
    salary: '5.5 LPA',
    location: 'Noida, India',
    deadline: '2026-08-22',
    minGpa: 6.0,
    description: 'Monitor fleet dispatch coordinate sheets, match actual transit runtimes against algorithmic target maps, and log tracking variances.',
    branches: ['All Engineering Branches'],
    logo: '📦',
    platform: 'Naukri',
    platformUrl: 'https://www.naukri.com',
    platformColor: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
    experience: '0 Years (Freshers)'
  }
];

interface JobDrivesProps {
  userGpa?: number;
  onApplyJob?: () => void;
}

export default function JobDrives({ userGpa = 8.9, onApplyJob }: JobDrivesProps) {
  // Pending user choices
  const [pendingSearchQuery, setPendingSearchQuery] = useState('');
  const [pendingPlatform, setPendingPlatform] = useState<string>('All');
  const [pendingEligibleOnly, setPendingEligibleOnly] = useState<boolean>(false);
  const [pendingMinSalaryTier, setPendingMinSalaryTier] = useState<number>(0);
  const [pendingBranch, setPendingBranch] = useState<string>('All');

  // Currently applied filters
  const [activeSearchQuery, setActiveSearchQuery] = useState('');
  const [activePlatform, setActivePlatform] = useState<string>('All');
  const [activeEligibleOnly, setActiveEligibleOnly] = useState<boolean>(false);
  const [activeMinSalaryTier, setActiveMinSalaryTier] = useState<number>(0);
  const [activeBranch, setActiveBranch] = useState<string>('All');

  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
  const [appliedCustomJobs, setAppliedCustomJobs] = useState<JobDrive[]>([]);
  const [viewTab, setViewTab] = useState<'all' | 'applied'>('all');

  // Generate dynamic custom jobs based on active search query
  const customJobs = React.useMemo(() => {
    const cleanQuery = activeSearchQuery.trim();
    if (!cleanQuery) return [];
    
    const lowerQuery = cleanQuery.toLowerCase();
    const isPlatformSearch = ['linkedin', 'naukri', 'indeed', 'internshala'].includes(lowerQuery);
    if (isPlatformSearch) return [];

    const formatRoleTitle = (q: string): string => {
      return q.split(/\s+/).map(word => {
        const lower = word.toLowerCase();
        if (lower === 'ui/ux') return 'UI/UX';
        if (lower === 'qa') return 'QA';
        if (lower === 'it') return 'IT';
        if (lower === 'cs') return 'CS';
        if (lower.length <= 2) return word.toUpperCase();
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      }).join(' ');
    };

    const formattedRole = formatRoleTitle(cleanQuery);

    const platforms: Array<{
      name: 'LinkedIn' | 'Naukri' | 'Indeed' | 'Internshala';
      color: string;
      logo: string;
      getUrl: (q: string) => string;
      company: string;
      salary: string;
      location: string;
    }> = [
      {
        name: 'LinkedIn',
        logo: '🌐',
        color: 'bg-blue-600/20 text-blue-400 border-blue-500/30',
        getUrl: (q) => `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(q)}`,
        company: 'LinkedIn Careers Platform',
        salary: '12 - 35 LPA',
        location: 'Bangalore / Remote',
      },
      {
        name: 'Naukri',
        logo: '💻',
        color: 'bg-teal-600/20 text-teal-400 border-teal-500/30',
        getUrl: (q) => `https://www.naukri.com/jobs-in-india?k=${encodeURIComponent(q)}`,
        company: 'Naukri Jobs Hub',
        salary: '8 - 25 LPA',
        location: 'Hyderabad / Delhi NCR',
      },
      {
        name: 'Indeed',
        logo: '▲',
        color: 'bg-indigo-600/20 text-indigo-400 border-indigo-500/30',
        getUrl: (q) => `https://www.indeed.com/jobs?q=${encodeURIComponent(q)}`,
        company: 'Indeed Jobs Portal',
        salary: '10 - 30 LPA',
        location: 'Mumbai / Remote',
      },
      {
        name: 'Internshala',
        logo: '💳',
        color: 'bg-sky-600/20 text-sky-400 border-sky-500/30',
        getUrl: (q) => `https://internshala.com/jobs/keywords-${encodeURIComponent(q)}`,
        company: 'Internshala Verified Jobs',
        salary: '4 - 15 LPA',
        location: 'Pune / Remote',
      }
    ];

    return platforms.map((p, idx) => ({
      id: `custom-job-${idx}-${cleanQuery.toLowerCase().replace(/\s+/g, '-')}`,
      company: p.company,
      role: formattedRole,
      salary: p.salary,
      location: p.location,
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      minGpa: userGpa - 0.5 > 6.0 ? Math.round((userGpa - 0.5) * 10) / 10 : 6.0,
      description: `Apply for verified ${formattedRole} openings matching your profile directly on ${p.name}. Explore live postings for freshers and entry-level positions.`,
      branches: ['Computer Science', 'Information Technology', 'All Engineering Branches'],
      logo: p.logo,
      platform: p.name,
      platformUrl: p.getUrl(cleanQuery),
      platformColor: p.color,
      experience: '0 Years (Freshers)'
    }));
  }, [activeSearchQuery, userGpa]);

  // Combine custom jobs and regular pool for tracking purposes
  const allAvailableJobs = React.useMemo(() => {
    const merged = [...customJobs, ...JOB_POOL];
    appliedCustomJobs.forEach(aj => {
      if (!merged.some(j => j.id === aj.id)) {
        merged.push(aj);
      }
    });
    return merged;
  }, [customJobs, appliedCustomJobs]);

  const parseSalary = (salaryStr: string): number => {
    const match = salaryStr.match(/\d+(\.\d+)?/);
    return match ? parseFloat(match[0]) : 0;
  };

  const handleApplyFilters = () => {
    setActiveSearchQuery(pendingSearchQuery);
    setActivePlatform(pendingPlatform);
    setActiveEligibleOnly(pendingEligibleOnly);
    setActiveMinSalaryTier(pendingMinSalaryTier);
    setActiveBranch(pendingBranch);
  };

  const handleClearFilters = () => {
    setPendingSearchQuery('');
    setPendingPlatform('All');
    setPendingEligibleOnly(false);
    setPendingMinSalaryTier(0);
    setPendingBranch('All');

    setActiveSearchQuery('');
    setActivePlatform('All');
    setActiveEligibleOnly(false);
    setActiveMinSalaryTier(0);
    setActiveBranch('All');
  };

  const hasUnappliedFilters = 
    pendingSearchQuery !== activeSearchQuery ||
    pendingPlatform !== activePlatform ||
    pendingEligibleOnly !== activeEligibleOnly ||
    pendingMinSalaryTier !== activeMinSalaryTier ||
    pendingBranch !== activeBranch;

  // Real-time Search Engine Filtration logic
  const filteredJobs = React.useMemo(() => {
    let matched = JOB_POOL.filter((job) => {
      // prioritizes matching company name first, then role/desc details
      const companyMatch = job.company.toLowerCase().includes(activeSearchQuery.toLowerCase());
      const detailsMatch = `${job.role} ${job.description} ${job.location} ${job.platform} ${job.experience}`.toLowerCase().includes(activeSearchQuery.toLowerCase());
      return companyMatch || detailsMatch;
    });

    matched = [...customJobs, ...matched];

    if (activePlatform !== 'All') {
      matched = matched.filter(job => job.platform === activePlatform);
    }

    if (activeEligibleOnly) {
      matched = matched.filter(job => userGpa >= job.minGpa);
    }

    if (activeMinSalaryTier > 0) {
      matched = matched.filter(job => {
        const salaryNum = parseSalary(job.salary);
        return salaryNum >= activeMinSalaryTier;
      });
    }

    if (activeBranch !== 'All') {
      matched = matched.filter(job => 
        job.branches.some(b => b.toLowerCase().includes(activeBranch.toLowerCase())) ||
        job.branches.some(b => b.toLowerCase().includes('all') || b.toLowerCase().includes('engineering'))
      );
    }
    
    return matched;
  }, [activeSearchQuery, customJobs, activePlatform, activeEligibleOnly, activeMinSalaryTier, activeBranch, userGpa]);

  const appliedJobsList = React.useMemo(() => {
    return allAvailableJobs.filter((job) => appliedJobIds.includes(job.id));
  }, [allAvailableJobs, appliedJobIds]);

  const getPlatformSearchUrl = (job: JobDrive) => {
    if (job.platformUrl.includes('?q=') || job.platformUrl.includes('?keywords=') || job.platformUrl.includes('?k=') || job.platformUrl.includes('keywords-')) {
      return job.platformUrl;
    }
    const query = `${job.role} ${job.company}`;
    const encodedQuery = encodeURIComponent(query);
    
    if (job.platform === 'LinkedIn') {
      return `https://www.linkedin.com/jobs/search/?keywords=${encodedQuery}`;
    } else if (job.platform === 'Naukri') {
      return `https://www.naukri.com/jobs-in-india?k=${encodedQuery}`;
    } else if (job.platform === 'Indeed') {
      return `https://www.indeed.com/jobs?q=${encodedQuery}`;
    } else if (job.platform === 'Internshala') {
      return `https://internshala.com/jobs/keywords-${encodedQuery}`;
    }
    return job.platformUrl;
  };

  const handleVisitJob = (job: JobDrive) => {
    const targetUrl = getPlatformSearchUrl(job);
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleMarkAsApplied = (job: JobDrive) => {
    if (!appliedJobIds.includes(job.id)) {
      setAppliedJobIds((prev) => [...prev, job.id]);
      if (job.id.startsWith('custom-job-')) {
        setAppliedCustomJobs((prev) => [...prev, job]);
      }
      if (onApplyJob) {
        onApplyJob();
      }
    }
  };

  const handleRemoveFromApplied = (jobId: string) => {
    setAppliedJobIds((prev) => prev.filter((id) => id !== jobId));
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      
      {/* FILTER CONTROLLERS PANEL HEADER */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
        
        {/* Row 1: Search & Main Mode Tabs */}
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
          <div className="flex-1 relative">
            <span className="absolute left-3.5 top-3 text-slate-400 text-sm">🔍</span>
            <input
              type="text"
              value={pendingSearchQuery}
              onChange={(e) => setPendingSearchQuery(e.target.value)}
              placeholder="Search by company (e.g. Infosys, Google, Wipro) or job role..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-200 placeholder-slate-600 focus:outline-none transition-all pl-10"
            />
          </div>

          <div className="flex gap-2 w-full lg:w-auto">
            <button
              onClick={() => setViewTab('all')}
              className={`flex-1 lg:flex-initial px-5 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                viewTab === 'all'
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                  : 'bg-slate-950 border-slate-800 text-slate-450 hover:bg-slate-900'
              }`}
            >
              All Freshers Drives ({filteredJobs.length})
            </button>

            <button
              onClick={() => setViewTab('applied')}
              className={`flex-1 lg:flex-initial px-5 py-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                viewTab === 'applied'
                  ? 'bg-amber-600 border-amber-500 text-white shadow-md'
                  : 'bg-slate-950 border-slate-800 text-slate-455 hover:bg-slate-900'
              }`}
            >
              <span>📁 My Applied Tracker</span>
              <span className="bg-slate-900 text-amber-400 px-2 py-0.5 rounded-md border border-slate-700 text-[10px] font-mono font-bold">
                {appliedJobIds.length}
              </span>
            </button>
          </div>
        </div>

        {/* Row 2: Advanced Criteria Filters */}
        <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Platform filter pills */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500">
              Filter by Platform (Pending Application)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'LinkedIn', 'Naukri', 'Indeed', 'Internshala'].map((plat) => {
                const isSelected = pendingPlatform === plat;
                return (
                  <button
                    key={plat}
                    onClick={() => setPendingPlatform(plat)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                      isSelected
                        ? plat === 'LinkedIn' ? 'bg-blue-600/20 border-blue-500 text-blue-400 shadow'
                          : plat === 'Naukri' ? 'bg-teal-600/20 border-teal-500 text-teal-400 shadow'
                          : plat === 'Indeed' ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400 shadow'
                          : plat === 'Internshala' ? 'bg-sky-600/20 border-sky-500 text-sky-400 shadow'
                          : 'bg-indigo-600/20 border-indigo-500 text-indigo-400 shadow'
                        : 'bg-slate-950 border-slate-800 text-slate-455 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    {plat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Salary filter selector */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500">
              Min Stipend / Package
            </label>
            <select
              value={pendingMinSalaryTier}
              onChange={(e) => setPendingMinSalaryTier(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs font-bold text-slate-300 focus:outline-none transition-colors"
            >
              <option value={0}>All CTC Ranges</option>
              <option value={5}>5+ LPA</option>
              <option value={12}>12+ LPA</option>
              <option value={20}>20+ LPA</option>
              <option value={30}>30+ LPA</option>
            </select>
          </div>

          {/* Target Branch selector */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500">
              Target Discipline
            </label>
            <select
              value={pendingBranch}
              onChange={(e) => setPendingBranch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs font-bold text-slate-300 focus:outline-none transition-colors"
            >
              <option value="All">All Engineering</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Tech</option>
              <option value="Electronics">Electronics</option>
              <option value="Electrical">Electrical</option>
            </select>
          </div>

        </div>

        {/* Row 3: Live GPA Switch & Apply Button */}
        <div className="pt-3 border-t border-slate-800/40 flex justify-between items-center flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPendingEligibleOnly(!pendingEligibleOnly)}
              className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-250 ease-in-out cursor-pointer ${
                pendingEligibleOnly ? 'bg-emerald-500' : 'bg-slate-850'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-250 ease-in-out ${
                  pendingEligibleOnly ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
            <span className="text-[11px] font-bold text-slate-300">
              Only show eligible drives (GPA Required &le; <span className="text-cyan-400 font-mono">{userGpa}</span>)
            </span>
          </div>

          <div className="flex items-center gap-4">
            {pendingSearchQuery || pendingPlatform !== 'All' || pendingEligibleOnly || pendingMinSalaryTier > 0 || pendingBranch !== 'All' ||
             activeSearchQuery || activePlatform !== 'All' || activeEligibleOnly || activeMinSalaryTier > 0 || activeBranch !== 'All' ? (
              <button
                onClick={handleClearFilters}
                className="text-slate-500 hover:text-slate-400 text-xs font-bold transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            ) : null}

            <button
              onClick={handleApplyFilters}
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer flex items-center gap-1.5 ${
                hasUnappliedFilters
                  ? 'bg-gradient-to-r from-[#6D28D9] via-[#3B82F6] to-[#06B6D4] text-white shadow-lg shadow-[#3B82F6]/30 animate-pulse scale-[1.02]'
                  : 'bg-slate-800 text-slate-400 border border-slate-700 cursor-not-allowed'
              }`}
            >
              <span>Apply Filters</span>
              {hasUnappliedFilters && <span className="text-[9px]">⚡</span>}
            </button>
          </div>
        </div>

      </div>

      {/* CORE DISPLAY CARD GRID MATRIX */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(viewTab === 'all' ? filteredJobs : appliedJobsList).length === 0 ? (
          <div className="col-span-full bg-slate-900/40 border border-slate-800/60 p-12 rounded-2xl text-center">
            <span className="text-3xl block mb-2">📁</span>
            <h4 className="text-slate-300 font-medium text-sm">No matched records found</h4>
          </div>
        ) : (
          (viewTab === 'all' ? filteredJobs : appliedJobsList).map((job) => {
            const isEligible = userGpa >= job.minGpa;
            const hasApplied = appliedJobIds.includes(job.id);

            return (
              <div 
                key={job.id} 
                className={`bg-slate-900 border rounded-2xl p-5 flex flex-col justify-between transition-all ${
                  hasApplied ? 'border-emerald-500/40 shadow-emerald-950/10' : 'border-slate-800 shadow-xl hover:border-slate-700'
                }`}
              >
                {/* Job Info Header Block */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-lg shadow-inner">
                      {job.logo}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-100">{job.company}</h3>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${job.platformColor}`}>
                          Via {job.platform}
                        </span>
                      </div>
                      <p className="text-xs text-indigo-400 font-medium">{job.role}</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border uppercase tracking-wider ${
                      isEligible ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                    }`}>
                      {isEligible ? 'Eligible' : 'Ineligible'}
                    </span>
                    <span className="text-[9px] text-amber-400 bg-amber-500/5 border border-amber-500/20 px-1.5 py-0.5 rounded font-medium">
                      {job.experience}
                    </span>
                  </div>
                </div>

                {/* Job Properties Layout */}
                <div className="grid grid-cols-3 gap-2 bg-slate-950/60 border border-slate-800 p-2.5 rounded-xl text-center mb-4">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-semibold">Stipend / CTC</span>
                    <span className="text-xs font-bold text-slate-200">{job.salary}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-semibold">Location</span>
                    <span className="text-xs font-medium text-slate-300 truncate block px-0.5">{job.location}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-semibold">Closing On</span>
                    <span className="text-xs font-mono font-medium text-amber-500">{job.deadline}</span>
                  </div>
                </div>

                {/* Description Segment */}
                <p className="text-xs text-slate-400 leading-relaxed mb-4 flex-1">
                  {job.description}
                </p>

                {/* Card Action Footer */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80 items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {job.branches.map((br, idx) => (
                      <span key={idx} className="bg-slate-950 text-[10px] px-2 py-0.5 rounded border border-slate-800 text-slate-500 font-medium">
                        {br}
                      </span>
                    ))}
                  </div>

                  <div>
                    {hasApplied ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleVisitJob(job)}
                          className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-400 text-[11px] rounded-lg border border-slate-800 transition-all font-medium"
                        >
                          Revisit Platform ↗
                        </button>
                        <div className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 text-[11px] font-bold rounded-lg border border-emerald-500/20">
                          ✓ Saved in Tracker
                        </div>
                        <button
                          onClick={() => handleRemoveFromApplied(job.id)}
                          className="text-slate-500 hover:text-rose-450 text-[11px] font-bold px-1.5 py-1 rounded transition-colors"
                          title="Remove from tracker"
                        >
                          Undo
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleVisitJob(job)}
                          disabled={!isEligible}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all border ${
                            isEligible
                              ? 'bg-slate-950 border-slate-850 hover:border-slate-700 text-slate-300 hover:bg-slate-900 active:scale-95'
                              : 'bg-slate-950 text-slate-600 border-slate-900 cursor-not-allowed'
                          }`}
                        >
                          Apply via {job.platform} ↗
                        </button>
                        <button
                          onClick={() => handleMarkAsApplied(job)}
                          disabled={!isEligible}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                            isEligible
                              ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg active:scale-95'
                              : 'bg-slate-950 text-slate-600 border border-slate-900 cursor-not-allowed'
                          }`}
                        >
                          Mark as Applied
                        </button>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}