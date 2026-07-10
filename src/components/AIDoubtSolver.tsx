import React, { useState } from "react";
import { Sparkles, HelpCircle, Send, Calendar, Clock, BookOpen, Brain, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";

export default function AIDoubtSolver() {
  const [activeMode, setActiveMode] = useState<"solver" | "planner">("solver");

  // Solver states
  const [questionText, setQuestionText] = useState("");
  const [subject, setSubject] = useState("Biology");
  const [topic, setTopic] = useState("");
  const [solution, setSolution] = useState("");
  const [solving, setSolving] = useState(false);

  // Planner states
  const [dailyHours, setDailyHours] = useState(6);
  const [weakAreas, setWeakAreas] = useState("");
  const [targetScore, setTargetScore] = useState(650);
  const [currentPhase, setCurrentPhase] = useState("Class 12 / Dropper");
  const [timetable, setTimetable] = useState("");
  const [planning, setPlanning] = useState(false);

  const handleSolveDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;

    setSolving(true);
    setSolution("");

    try {
      const res = await fetch("/api/ai/doubt-solver", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionText,
          subject,
          topic
        })
      });

      if (res.ok) {
        const data = await res.json();
        setSolution(data.solution);
      } else {
        setSolution("### Error\nFailed to compile AI response. Check server logs or try again.");
      }
    } catch (err) {
      console.error(err);
      setSolution("### Error\nNetwork exception communicating with NEET Compass AI core.");
    } finally {
      setSolving(false);
    }
  };

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setPlanning(true);
    setTimetable("");

    try {
      const res = await fetch("/api/ai/study-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dailyHours,
          weakAreas,
          targetScore,
          currentPhase
        })
      });

      if (res.ok) {
        const data = await res.json();
        setTimetable(data.plan);
      } else {
        setTimetable("### Error\nFailed to compile personalized timeline. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setTimetable("### Error\nNetwork exception communicating with NEET Compass AI core.");
    } finally {
      setPlanning(false);
    }
  };

  return (
    <div className="space-y-6 font-sans" id="ai-doubt-view">
      {/* SECTION BANNER */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-indigo-400" /> NEET Compass AI Study Assistant
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-2xl">
          Instantly solve doubts, receive detailed step-by-step biological and physical science explanations, or synthesize custom 7-day NEET study timetables.
        </p>

        {/* TAB NAVIGATION */}
        <div className="flex flex-wrap gap-2 mt-6 border-b border-slate-800 pb-3 text-xs">
          <button
            onClick={() => setActiveMode("solver")}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeMode === "solver" 
                ? "bg-indigo-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            💬 Instant Doubt Solver
          </button>
          <button
            onClick={() => setActiveMode("planner")}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeMode === "planner" 
                ? "bg-indigo-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            📅 Personalized Timetable Planner
          </button>
        </div>
      </div>

      {activeMode === "solver" ? (
        /* DOUBT SOLVER UI LAYOUT */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Query Inputs */}
          <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-5 h-fit space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Doubt Criteria
            </h3>

            <form onSubmit={handleSolveDoubt} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Subject</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs focus:outline-none focus:border-indigo-500"
                >
                  <option value="Biology">Biology</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">Topic / Subchapter (Optional)</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Kranz Anatomy or Photoelectric threshold"
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">Explain your academic doubt</label>
                <textarea
                  required
                  rows={4}
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Explain exactly what you are struggling to understand. (e.g., 'What is the significance of heavy 15N Nitrogen in proving semi-conservative DNA replication?')"
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                disabled={solving}
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {solving ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Consult AI Pedagogue</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* AI Solution Screen */}
          <div className="lg:col-span-2">
            {solving ? (
              <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-16 text-center text-gray-400 space-y-3">
                <RefreshCw className="w-8 h-8 mx-auto animate-spin text-purple-400" />
                <h4 className="text-white font-bold">Synthesizing Pedagogical Explanation...</h4>
                <p className="text-xs max-w-sm mx-auto">Evaluating NCERT concepts, previous exams patterns, and core physical mechanics.</p>
              </div>
            ) : solution ? (
              <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-6 md:p-8 space-y-4 max-h-[550px] overflow-y-auto shadow-lg">
                <div className="flex items-center justify-between border-b border-[#243347] pb-3 mb-4">
                  <span className="bg-purple-500/10 text-purple-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-purple-500/20 uppercase tracking-widest flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> AI Resolved Response
                  </span>
                  <span className="text-[10px] text-gray-500 font-mono">Completed via Gemini</span>
                </div>

                <div className="markdown-body text-xs text-gray-300 leading-relaxed whitespace-pre-line space-y-4">
                  <ReactMarkdown>{solution}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-16 text-center text-gray-400">
                <HelpCircle className="w-12 h-12 mx-auto text-gray-600 mb-3" />
                <h4 className="text-white font-bold">Doubt Solver Workspace</h4>
                <p className="text-xs mt-1.5 max-w-md mx-auto">
                  Type your biology processes, reaction mechanism, or vector calculations in the left column. Receive customized, beautifully structured responses.
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* TIMETABLE PLANNER UI LAYOUT */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Planner Inputs */}
          <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5 h-fit space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider border-b border-[#243347] pb-2">
              Syllabus Timeline Criteria
            </h3>

            <form onSubmit={handleGeneratePlan} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">Target Score (NEET UG)</label>
                <input
                  type="number"
                  min="300"
                  max="720"
                  required
                  value={targetScore}
                  onChange={(e) => setTargetScore(Number(e.target.value))}
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">Available Practice Hours (Daily)</label>
                <select
                  value={dailyHours}
                  onChange={(e) => setDailyHours(Number(e.target.value))}
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                >
                  <option value={4}>4 Hours (Class 11/12 Regular)</option>
                  <option value={6}>6 Hours (Intense Preparation)</option>
                  <option value={8}>8 Hours+ (Dropper / Marathon)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">Aspirant Phase</label>
                <select
                  value={currentPhase}
                  onChange={(e) => setCurrentPhase(e.target.value)}
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                >
                  <option value="Class 11 Student">Class 11 Student (Base Building)</option>
                  <option value="Class 12 / Board Focus">Class 12 Student (Board + NEET)</option>
                  <option value="Dropper / Repeater">Dropper / Repeater (Focus PYQs & speed)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">Weak chapters/topics to target</label>
                <input
                  type="text"
                  required
                  value={weakAreas}
                  onChange={(e) => setWeakAreas(e.target.value)}
                  placeholder="e.g. Rotational Mechanics, Plant Hormones, Hydrocarbons"
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                disabled={planning}
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {planning ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Compile Study Timetable</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Timetable planner result */}
          <div className="lg:col-span-2">
            {planning ? (
              <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-16 text-center text-gray-400 space-y-3">
                <RefreshCw className="w-8 h-8 mx-auto animate-spin text-purple-400" />
                <h4 className="text-white font-bold">Compiling study schedule...</h4>
                <p className="text-xs max-w-sm mx-auto">Allocating study buffers, timing Mock sessions, and mapping NCERT page references.</p>
              </div>
            ) : timetable ? (
              <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-6 md:p-8 space-y-4 max-h-[550px] overflow-y-auto shadow-lg">
                <div className="flex items-center justify-between border-b border-[#243347] pb-3 mb-4">
                  <span className="bg-purple-500/10 text-purple-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-purple-500/20 uppercase tracking-widest flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Mapped Study Plan
                  </span>
                  <span className="text-[10px] text-gray-500 font-mono">Generated via Gemini</span>
                </div>

                <div className="markdown-body text-xs text-gray-300 leading-relaxed whitespace-pre-line space-y-4">
                  <ReactMarkdown>{timetable}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-16 text-center text-gray-400">
                <Calendar className="w-12 h-12 mx-auto text-gray-600 mb-3" />
                <h4 className="text-white font-bold">Personalized Schedule workspace</h4>
                <p className="text-xs mt-1.5 max-w-md mx-auto">
                  Provide your daily study hours, aspirational phase and weak chapters in the left panel to construct an optimized day-by-day timetable mapping.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
