import React, { useState, useEffect } from "react";
import { UserProfile } from "../types";
import DailyStudyGoals from "./DailyStudyGoals";
import { 
  Award, Clock, Compass, BookOpen, Brain, 
  HelpCircle, Sparkles, AlertCircle, TrendingUp, Calendar, ChevronRight
} from "lucide-react";
import { motion } from "motion/react";

interface DashboardProps {
  user: UserProfile;
  onChangeTab: (tab: string) => void;
  onRefreshUser: (updatedUser: UserProfile) => void;
}

export default function Dashboard({ user, onChangeTab, onRefreshUser }: DashboardProps) {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [greeting, setGreeting] = useState("Hello");
  const [quote, setQuote] = useState({ text: "", author: "" });

  const motivationalQuotes = [
    { text: "The hard work you put in today will cure a patient tomorrow.", author: "NEET Compass Slogan" },
    { text: "Stethoscope is an ornament worn by heroes, earned with sleepless nights.", author: "Dr. Rohini Iyer" },
    { text: "Success is the sum of small, positive efforts repeated day in and day out.", author: "Robert Collier" },
    { text: "In anatomy, genetics, or organic reactants—repetition is your best shield.", author: "Biology Educator" },
    { text: "It is not about perfect; it is about effort. When you bring that effort every single day, that is where transformation happens.", author: "Anonymous" }
  ];

  // Calculate countdown to next NEET Exam (May 3, 2026 or similar)
  useEffect(() => {
    const neetDate = new Date("2027-05-02T10:00:00+05:30").getTime();
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = neetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((difference % (1000 * 60)) / 1000);
        setCountdown({ days, hours, mins, secs });
      }
    }, 1000);

    // Dynamic greeting based on time
    const hr = new Date().getHours();
    if (hr < 12) setGreeting("Good Morning");
    else if (hr < 17) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");

    // Random quote
    const randIdx = Math.floor(Math.random() * motivationalQuotes.length);
    setQuote(motivationalQuotes[randIdx]);

    return () => clearInterval(interval);
  }, []);

  const dailyGoalMinutes = 300; // 5 hours standard target for NEET preparation
  const actualMinutes = user.totalStudyMinutes || 0;
  const targetPercent = Math.min(100, Math.round((actualMinutes / dailyGoalMinutes) * 100));

  const quickLinks = [
    { 
      id: "pyqs", 
      title: "Previous Year Questions", 
      desc: "Chapter-wise actual exam questions (NEET, AIIMS, JEE)", 
      icon: <BookOpen className="w-5 h-5 text-emerald-400" />, 
      color: "border-emerald-500/20 bg-emerald-500/5 hover:border-emerald-400/50" 
    },
    { 
      id: "mocks", 
      title: "Interactive Mock Exams", 
      desc: "Simulate timed testing conditions, score analysis", 
      icon: <Award className="w-5 h-5 text-amber-400" />, 
      color: "border-amber-500/20 bg-amber-500/5 hover:border-amber-400/50" 
    },
    { 
      id: "tracker", 
      title: "Pomodoro & Study Tracker", 
      desc: "Track study minutes, Pomodoro loops, streaks", 
      icon: <Clock className="w-5 h-5 text-blue-400" />, 
      color: "border-blue-500/20 bg-blue-500/5 hover:border-blue-400/50" 
    },
    { 
      id: "doubt-solver", 
      title: "AI Doubts & Study Planner", 
      desc: "Instant pedagogical answers, customized timetables", 
      icon: <Sparkles className="w-5 h-5 text-purple-400" />, 
      color: "border-purple-500/20 bg-purple-500/5 hover:border-purple-400/50" 
    },
    { 
      id: "counselling", 
      title: "Counselling & Prediction", 
      desc: "Predict medical colleges, search last 5 year cutoffs", 
      icon: <Compass className="w-5 h-5 text-teal-400" />, 
      color: "border-teal-500/20 bg-teal-500/5 hover:border-teal-400/50" 
    },
    { 
      id: "ncert-highlights", 
      title: "NCERT & Flashcards", 
      desc: "Study mnemonics, active recall, diagram checklists", 
      icon: <Brain className="w-5 h-5 text-rose-400" />, 
      color: "border-rose-500/20 bg-rose-500/5 hover:border-rose-400/50" 
    }
  ];

  return (
    <div className="space-y-6 md:space-y-8 font-sans" id="dashboard-view">
      {/* HEADER SECTION WITH HERO SLATE */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-950/85 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
        {/* Glow dots */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Award className="w-4 h-4 text-indigo-400 animate-pulse" /> Welcome back, Future Doctor!
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            {greeting}, {user.name}
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Currently practicing from <strong className="text-white">{user.state}</strong> under <strong className="text-white">{user.category}</strong> category. Let's maximize your daily target today.
          </p>

          <div className="mt-4 p-3.5 bg-[#0F172A]/60 border border-slate-800 rounded-xl text-xs text-slate-300 max-w-lg flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>
              <strong>Quote of the day:</strong> "{quote.text}" — <span className="text-slate-400 font-medium">{quote.author}</span>
            </span>
          </div>
        </div>

        {/* STUDY STREAK CARD */}
        <div className="flex items-center gap-4 bg-slate-800/40 border border-slate-700/50 p-4 rounded-xl shrink-0 w-full md:w-auto shadow-md">
          <div className="text-4xl">🔥</div>
          <div>
            <div className="text-2xl font-black text-white font-mono">{user.streak || 0} Days</div>
            <div className="text-xs text-slate-400 font-medium">Active Study Streak</div>
          </div>
        </div>
      </div>

      {/* TWO COLUMN ROW: COUNTDOWN & CORE METRICS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* NEET COUNTDOWN BOARD */}
        <div className="lg:col-span-2 bg-[#1E293B] border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-indigo-400" /> NEET UG 2027 Official Countdown
            </h3>
            <span className="bg-indigo-500/20 text-indigo-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-indigo-500/30">
              Target: May 2, 2027
            </span>
          </div>

          <div className="grid grid-cols-4 gap-3 text-center my-4">
            <div className="bg-[#0F172A] border border-slate-800 p-3 rounded-xl shadow-inner">
              <div className="text-3xl md:text-4xl font-extrabold text-white font-mono">{countdown.days}</div>
              <div className="text-[10px] text-slate-400 uppercase font-medium mt-1">Days</div>
            </div>
            <div className="bg-[#0F172A] border border-slate-800 p-3 rounded-xl shadow-inner">
              <div className="text-3xl md:text-4xl font-extrabold text-indigo-400 font-mono">{countdown.hours}</div>
              <div className="text-[10px] text-slate-400 uppercase font-medium mt-1">Hours</div>
            </div>
            <div className="bg-[#0F172A] border border-slate-800 p-3 rounded-xl shadow-inner">
              <div className="text-3xl md:text-4xl font-extrabold text-white font-mono">{countdown.mins}</div>
              <div className="text-[10px] text-slate-400 uppercase font-medium mt-1">Mins</div>
            </div>
            <div className="bg-[#0F172A] border border-slate-800 p-3 rounded-xl shadow-inner">
              <div className="text-3xl md:text-4xl font-extrabold text-teal-400 font-mono animate-pulse">{countdown.secs}</div>
              <div className="text-[10px] text-slate-400 uppercase font-medium mt-1">Secs</div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 text-xs text-slate-400 bg-[#0F172A]/40 p-2.5 rounded-xl border border-slate-800">
            <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Time management is key. Consistent 5-hour daily practice improves accuracy by up to 34%.</span>
          </div>
        </div>

        {/* DAILY PERFORMANCE TRACKER */}
        <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-indigo-400" /> Daily Practice Target
            </h3>
            <span className="text-xs text-slate-400 font-mono">{actualMinutes}m / {dailyGoalMinutes}m</span>
          </div>

          <div className="flex items-center justify-center py-4">
            <div className="relative w-28 h-28 flex items-center justify-center">
              {/* SVG Radial Meter */}
              <svg className="w-full h-full transform -rotate-90">
                <circle 
                  cx="56" cy="56" r="48" 
                  className="stroke-slate-800" strokeWidth="10" fill="transparent" 
                />
                <circle 
                  cx="56" cy="56" r="48" 
                  className="stroke-indigo-500 transition-all duration-1000" strokeWidth="10" 
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 48}
                  strokeDashoffset={2 * Math.PI * 48 * (1 - targetPercent / 100)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-black text-white font-mono">{targetPercent}%</span>
                <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest">Completed</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onChangeTab("tracker")}
            className="w-full mt-2 bg-[#0F172A] hover:bg-slate-800 border border-slate-800 text-slate-300 font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>Log Practice Minutes</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* DAILY STUDY GOALS SECTION */}
      <DailyStudyGoals user={user} onRefreshUser={onRefreshUser} />

      {/* CORE CAPABILITIES: BENTO-GRID LINK BOARD */}
      <div>
        <h3 className="text-lg font-bold text-white tracking-tight mb-4 flex items-center gap-2">
          <Compass className="w-5 h-5 text-indigo-400" /> Study compass modules
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <motion.div
              key={link.id}
              whileHover={{ y: -3 }}
              onClick={() => onChangeTab(link.id)}
              className={`p-5 rounded-2xl border ${link.color} transition-all cursor-pointer flex gap-4 text-left shadow-sm`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#0F172A] border border-slate-800 flex items-center justify-center shrink-0">
                {link.icon}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">{link.title}</h4>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{link.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SYLLABUS MAPPING & REVISION TRACKER */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-400" /> NEET Chapter syllabus weightage
          </h3>
          <span className="text-[10px] text-slate-400">Total 97 Chapters</span>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-white font-medium">Biology (38 Chapters - Botany & Zoology)</span>
              <span className="text-indigo-400 font-semibold">50% Weightage</span>
            </div>
            <div className="w-full bg-[#0F172A] h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-500 h-full rounded-full" style={{ width: "95%" }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-white font-medium">Chemistry (30 Chapters - Organic, Inorganic, Physical)</span>
              <span className="text-teal-400 font-semibold">25% Weightage</span>
            </div>
            <div className="w-full bg-[#0F172A] h-2 rounded-full overflow-hidden">
              <div className="bg-teal-400 h-full rounded-full" style={{ width: "70%" }}></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-white font-medium">Physics (29 Chapters - Mechanics, Electrodynamics, Modern)</span>
              <span className="text-amber-400 font-semibold">25% Weightage</span>
            </div>
            <div className="w-full bg-[#0F172A] h-2 rounded-full overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full" style={{ width: "55%" }}></div>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-[#0F172A] p-3 rounded-xl border border-slate-800 text-center">
            <div className="text-xs text-slate-400">Current Target Score</div>
            <div className="text-lg font-black text-white font-mono mt-0.5">{user.targetScore || 650} / 720</div>
          </div>
          <div className="bg-[#0F172A] p-3 rounded-xl border border-slate-800 text-center">
            <div className="text-xs text-slate-400">Predicted AI Rank</div>
            <div className="text-lg font-black text-indigo-400 font-mono mt-0.5">~12,400</div>
          </div>
          <div className="bg-[#0F172A] p-3 rounded-xl border border-slate-800 text-center">
            <div className="text-xs text-slate-400">Allotment Probability</div>
            <div className="text-lg font-black text-teal-400 font-mono mt-0.5">High (Govt)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
