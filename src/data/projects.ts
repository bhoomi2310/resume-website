import dsabuddySmall from '../assets/projects/dsabuddy-800.webp';
import dsabuddyLarge from '../assets/projects/dsabuddy-1600.webp';
import wajahSmall from '../assets/projects/wajah-800.webp';
import wajahLarge from '../assets/projects/wajah-1600.webp';
import gupshupSmall from '../assets/projects/gupshup-800.webp';
import gupshupLarge from '../assets/projects/gupshup-1600.webp';
import workmarkSmall from '../assets/projects/workmark-800.webp';
import workmarkLarge from '../assets/projects/workmark-1600.webp';
import epsilonSmall from '../assets/projects/epsilon-800.webp';
import epsilonLarge from '../assets/projects/epsilon-1600.webp';
import nakshaSmall from '../assets/projects/naksha-800.webp';
import nakshaLarge from '../assets/projects/naksha-1600.webp';
import financeTrackerSmall from '../assets/projects/finance-tracker-800.webp';
import financeTrackerLarge from '../assets/projects/finance-tracker-1600.webp';

export interface ProjectItem {
  id: string;
  name: string;
  /** Recognition or traction, only where there is some */
  badge?: string;
  /** The one thing that sets this project apart */
  feature: string;
  tagline: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: { small: string; large: string };
}

export const projectsData: ProjectItem[] = [
  {
    id: "dsabuddy",
    name: "DSABuddy",
    image: { small: dsabuddySmall, large: dsabuddyLarge },
    badge: "1000+ Users",
    feature: "Company Mines: interview questions grouped by the company that asked them, next to live leaderboards",
    tagline: "Placement Preparation & DSA Tracking Platform",
    description: "Built a full-stack PERN platform serving 1000+ college users with live leaderboards, company-wise interview prep, interview forums and DSA progress tracking. Developed the Sheets module by scraping and structuring LeetCode + GFG links; engineered Company Mines, onboarding flows, and a Multer + Cloudinary media pipeline using Tailwind CSS and shadcn/ui.",
    techStack: ["PostgreSQL", "Express.js", "React.js", "Node.js", "Tailwind CSS", "shadcn/ui", "Cloudinary"],
    githubUrl: "https://github.com/The-Debugging-Society/dsabuddy",
    liveUrl: "https://dsabuddy.com",
  },
  {
    id: "wajah",
    name: "Wajah",
    image: { small: wajahSmall, large: wajahLarge },
    feature: "Checks the sensors 3 hours after each job to prove whether the fix actually worked",
    tagline: "Pollution Control Room with Closed-Loop Verification",
    description: "Built a serverless AWS platform (SAM) that monitors 37 Delhi stations hourly with EventBridge + Lambda, diagnoses spike causes using sensor and NASA FIRMS data, and runs each work order through Step Functions, SNS, DynamoDB and S3 to verify the fix with sensor data 3 hours later. Built a Hindi/English AI assistant with the Strands Agents SDK (9 data tools, Bedrock-ready); stress-tested the verification method and published its false-success rate of 1 in 5.",
    techStack: ["AWS SAM", "Lambda", "EventBridge", "Step Functions", "DynamoDB", "S3", "Strands Agents SDK", "Bedrock"],
    githubUrl: "https://github.com/bhoomi2310/Wajah",
    liveUrl: "https://main.d1eobkifvxbx7f.amplifyapp.com/",
  },
  {
    id: "gupshup",
    name: "Gupshup",
    image: { small: gupshupSmall, large: gupshupLarge },
    badge: "Built for WeMakeDevs × AWS Winter Hacks",
    feature: "Reads your chats on your own device, and every AI claim links to the exact messages behind it",
    tagline: "Your Group Chats, Wrapped into a Private Year in Review",
    description: "Gupshup turns WhatsApp and Instagram chat exports into a private, tap-through year in review for groups and DMs, and can compare the same friendships across both apps. Chats are parsed and counted on the device; the AI only sees a small, anonymised sample that the user approves first, and every claim it writes links back to the messages behind it.",
    techStack: ["React", "TypeScript", "Vite", "AWS SAM", "Lambda", "DynamoDB", "Amazon Bedrock"],
    githubUrl: "https://github.com/bhoomi2310/GupShup",
    liveUrl: "https://gupshup.amplify.app/",
  },
  {
    id: "workmark",
    name: "WorkMark",
    image: { small: workmarkSmall, large: workmarkLarge },
    feature: "Grades real code with AI and issues a shareable credential backed by file-level evidence",
    tagline: "AI-Powered Micro-Internship & Skill Verification Platform",
    description: "Architected a MERN platform for companies to post micro-tasks and students to submit work, with JWT-based role access, bcryptjs authentication, and MongoDB schemas. Integrated Azure OpenAI (GPT-4) to evaluate submissions and generate structured skill-verification scores, per-skill breakdowns, resume bullets, and plagiarism risk.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Azure OpenAI GPT-4", "JWT", "Tailwind CSS"],
    githubUrl: "https://github.com/bhoomi2310/WorkMark",
  },
  {
    id: "epsilon",
    name: "Epsilon",
    image: { small: epsilonSmall, large: epsilonLarge },
    badge: "Grand Finalist, Adobe Express Add-ons Hackathon",
    feature: "Fixes off-brand designs automatically and scores how similar a brand looks to its competitors",
    tagline: "Adobe Express Brand Compliance & Automated Design AI",
    description: "AI add-on for Adobe Express doing real-time brand compliance scoring and automated design correction. Analyzes visual elements against brand guidelines with automated rule fixing and competitive similarity scoring. Selected as Grand Finalist in the Adobe Express Add-ons Hackathon.",
    techStack: ["React", "TypeScript", "Node.js", "Adobe Express Add-on SDK", "AI/ML", "Tailwind CSS"],
    githubUrl: "https://github.com/bhoomi2310/Epsilon",
    liveUrl: "https://epsilon-iota.vercel.app/",
  },
  {
    id: "naksha",
    name: "Naksha",
    image: { small: nakshaSmall, large: nakshaLarge },
    badge: "Top Performer",
    feature: "Pick a route by what matters: fastest, safest on well-lit roads, or scenic",
    tagline: "Intelligent Navigation for Indian Road Networks",
    description: "Smart navigation platform tailored specifically for Indian road conditions. Accounts for real-time road quality, traffic congestion, and safer transit options with ML-driven route predictions.",
    techStack: ["React", "TypeScript", "Node.js", "OpenRouteService", "Tailwind CSS"],
    githubUrl: "https://github.com/bhoomi2310/Naksha-Smart-India-Navigation",
    liveUrl: "https://naksha-smart-india-navigation.vercel.app/",
  },
  {
    id: "finance-tracker",
    name: "Finance Tracker",
    image: { small: financeTrackerSmall, large: financeTrackerLarge },
    feature: "A live dashboard in rupees that updates as you add income and expenses",
    tagline: "Personal Financial Analytics & Visualization",
    description: "Intelligent budgeting and expense tracking platform with interactive dashboards, categorised analytics, and real-time transaction updates for seamless personal wealth management.",
    techStack: ["React", "TypeScript", "Node.js", "Express.js", "SQLite", "TanStack Query", "Tailwind CSS"],
    githubUrl: "https://github.com/bhoomi2310/finance-tracker",
    liveUrl: "https://finance-tracker-i9yb.vercel.app/",
  }
];
