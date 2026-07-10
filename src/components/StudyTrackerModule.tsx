import React, { useState, useEffect } from "react";
import { UserProfile } from "../types";
import { 
  Clock, Play, Pause, RotateCcw, AlertTriangle, 
  ListTodo, TrendingUp, Calendar, Save, CheckCircle2 
} from "lucide-react";
import { motion } from "motion/react";

interface StudyTrackerModuleProps {
  user: UserProfile;
  onRefreshUser: (updatedUser: UserProfile) => void;
}

export default function StudyTrackerModule({ user, onRefreshUser }: StudyTrackerModuleProps) {
  // Pomodoro states
  const [pomodoroMinutes, setPomodoroMinutes] = useState(25);
  const [pomodoroSeconds, setPomodoroSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  // Manual log state
  const [logMinutes, setLogMinutes] = useState<number | "">("");
  const [logActivity, setLogActivity] = useState("");
  const [logging, setLogging] = useState(false);
  const [logSuccess, setLogSuccess] = useState(false);

  // Logs list state
  const [recentLogs, setRecentLogs] = useState<any[]>([]);

  const fetchLogs = async () => {
    try {
      const res = await fetch(`/api/study/logs?userId=${user.id}`);
      if (res.ok) setRecentLogs(await res.json());
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [user.id]);

  // Pomodoro countdown timer logic
  useEffect(() => {
    let intervalId: any;
    if (isActive) {
      intervalId = setInterval(() => {
        if (pomodoroSeconds > 0) {
          setPomodoroSeconds(pomodoroSeconds - 1);
        } else if (pomodoroSeconds === 0) {
          if (pomodoroMinutes === 0) {
            // Trigger alarm/switch state
            clearInterval(intervalId);
            handleCycleCompletion();
          } else {
            setPomodoroMinutes(pomodoroMinutes - 1);
            setPomodoroSeconds(59);
          }
        }
      }, 1000);
    }
    return () => clearInterval(intervalId);
  }, [isActive, pomodoroMinutes, pomodoroSeconds]);

  const handleCycleCompletion = async () => {
    setIsActive(false);
    
    // Play local soft beep or visual trigger
    if (!isBreak) {
      // Completed work cycle
      setCyclesCompleted(prev => prev + 1);
      alert("Pomodoro Work Session Complete! Take a well-deserved 5-minute breather.");
      
      // Auto-log Pomodoro Work (25 mins) to Server
      try {
        const res = await fetch("/api/study/log", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user.id,
            minutes: 25,
            activityName: "Completed Pomodoro Work Session"
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            onRefreshUser({
              ...user,
              totalStudyMinutes: data.user.totalStudyMinutes,
              streak: data.user.streak
            });
          }
          fetchLogs();
        }
      } catch (err) {
        console.error(err);
      }

      // Start break automatically
      setIsBreak(true);
      setPomodoroMinutes(5);
      setPomodoroSeconds(0);
    } else {
      alert("Break time's up! Let's resume the focus loop.");
      setIsBreak(false);
      setPomodoroMinutes(25);
      setPomodoroSeconds(0);
    }
  };

  const handleToggleTimer = () => {
    setIsActive(!isActive);
  };

  const handleResetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setPomodoroMinutes(25);
    setPomodoroSeconds(0);
  };

  const handleManualLogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!logMinutes || Number(logMinutes) <= 0) return;

    setLogging(true);
    setLogSuccess(false);

    try {
      const res = await fetch("/api/study/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          minutes: Number(logMinutes),
          activityName: logActivity || "General Self Study"
        })
      });

      if (res.ok) {
        const data = await res.json();
        setLogSuccess(true);
        setLogMinutes("");
        setLogActivity("");
        if (data.user) {
          onRefreshUser({
            ...user,
            totalStudyMinutes: data.user.totalStudyMinutes,
            streak: data.user.streak
          });
        }
        fetchLogs();
        setTimeout(() => setLogSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLogging(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans" id="tracker-view">
      
      {/* COLUMN 1: POMODORO TIMER CORE */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-between min-h-[380px] shadow-md">
        <div className="text-center w-full">
          <span className={`inline-block text-[10px] uppercase font-bold px-3 py-1 rounded-full border ${
            isBreak 
              ? "bg-blue-500/10 border-blue-500/20 text-blue-400" 
              : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
          }`}>
            {isBreak ? "🍵 Break Mode Active" : "📖 Deep Work Session"}
          </span>
          <h3 className="text-slate-400 text-xs mt-2">Maintain strict visual focus during countdown.</h3>
        </div>

        {/* Large Countdown Ticker */}
        <div className="my-6 text-center">
          <div className="text-6xl md:text-7xl font-black text-white font-mono tracking-tighter">
            {pomodoroMinutes.toString().padStart(2, "0")}:{pomodoroSeconds.toString().padStart(2, "0")}
          </div>
          <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">
            {isBreak ? "Rest & Breathe" : "Focus Timer running"}
          </div>
        </div>

        {/* Controls Layout */}
        <div className="w-full space-y-4">
          <div className="flex gap-2 justify-center">
            <button
              onClick={handleToggleTimer}
              className={`px-6 py-3 rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer ${
                isActive 
                  ? "bg-amber-500 text-black hover:bg-amber-400" 
                  : "bg-indigo-600 text-white hover:bg-indigo-500"
              }`}
            >
              {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isActive ? "Pause Focus" : "Begin Focus Loop"}</span>
            </button>
            <button
              onClick={handleResetTimer}
              className="bg-[#0F172A] border border-slate-800 text-slate-400 px-4 py-3 rounded-xl text-xs transition-all flex items-center gap-1 cursor-pointer hover:bg-slate-800/50"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>

          <div className="border-t border-slate-800 pt-4 text-center">
            <span className="text-[10px] text-slate-500 font-bold uppercase">
              Completed Loops: <span className="text-white font-mono">{cyclesCompleted} Sessions today</span>
            </span>
          </div>
        </div>
      </div>

      {/* COLUMN 2: MANUAL STUDY LOGS INPUT */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-md">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
            <Save className="w-4 h-4 text-indigo-400" /> Log Self Study Session
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Practice hours logged here increment your daily target progress and solidify your streak counter.
          </p>

          {logSuccess && (
            <div className="mb-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center gap-2 text-indigo-400 text-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>Study session archived successfully!</span>
            </div>
          )}

          <form onSubmit={handleManualLogSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Study Duration (in Minutes)</label>
              <input
                type="number"
                required
                min="1"
                value={logMinutes}
                onChange={(e) => setLogMinutes(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="e.g. 45"
                className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">What did you study?</label>
              <input
                type="text"
                required
                value={logActivity}
                onChange={(e) => setLogActivity(e.target.value)}
                placeholder="e.g. NCERT Genetics reading or DC Pandey rotational mechanics numericals"
                className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={logging}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {logging ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Archive Session</span>
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-4 p-3 bg-[#0c1015] border border-[#243347] rounded-xl flex items-start gap-2 text-[10px] text-gray-500">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>Strict accuracy is requested. Falsifying study logs degrades precision of predicted NEET exam percentiles.</span>
        </div>
      </div>

      {/* COLUMN 3: HISTORICAL WORK logs list */}
      <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-6 flex flex-col">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-400" /> Recent Study History
        </h3>

        {recentLogs.length === 0 ? (
          <div className="flex-1 bg-[#0c1015]/60 border border-[#243347] rounded-xl p-8 flex flex-col items-center justify-center text-center text-gray-500 text-xs">
            <Calendar className="w-8 h-8 text-gray-600 mb-2" />
            <span>No study sessions saved in database yet. Log your first Pomodoro session to see details!</span>
          </div>
        ) : (
          <div className="flex-1 space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {recentLogs.slice().reverse().map((log) => (
              <div key={log.id} className="p-3 bg-[#0c1015] border border-[#243347] rounded-xl flex items-center justify-between gap-3 hover:border-emerald-500/20 transition-all">
                <div className="space-y-1 truncate">
                  <div className="text-xs font-bold text-white truncate">{log.activityName}</div>
                  <div className="text-[9px] text-gray-500 font-mono">
                    {new Date(log.loggedAt).toLocaleDateString()} at {new Date(log.loggedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>

                <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-1 rounded-md shrink-0 font-mono">
                  +{log.minutes} mins
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
