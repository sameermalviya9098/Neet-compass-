import React, { useState, useEffect } from "react";
import { 
  BarChart3, Users, Landmark, Award, BookOpen, 
  Settings, CheckSquare, PlusCircle, RefreshCw, Star, Info, CheckCircle2 
} from "lucide-react";
import { motion } from "motion/react";

export default function AdminPanel() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"dashboard" | "add-question" | "add-cutoff" | "add-college">("dashboard");

  // Success indicator states
  const [successMsg, setSuccessMsg] = useState("");

  // Add Question form state
  const [qExamType, setQExamType] = useState("NEET");
  const [qSubject, setQSubject] = useState("Biology");
  const [qChapter, setQChapter] = useState("");
  const [qTopic, setQTopic] = useState("");
  const [qYear, setQYear] = useState(2024);
  const [qDifficulty, setQDifficulty] = useState("Medium");
  const [qText, setQText] = useState("");
  const [qOptA, setQOptA] = useState("");
  const [qOptB, setQOptB] = useState("");
  const [qOptC, setQOptC] = useState("");
  const [qOptD, setQOptD] = useState("");
  const [qCorrectIdx, setQCorrectIdx] = useState(0);
  const [qExplanation, setQExplanation] = useState("");
  const [qBookName, setQBookName] = useState("NCERT Biology Class 12");
  const [qBookChapter, setQBookChapter] = useState("");
  const [qPageRef, setQPageRef] = useState("");

  // Add Cutoff form state
  const [cCollegeId, setCCollegeId] = useState("");
  const [cYear, setCYear] = useState(2024);
  const [cQuota, setCQuota] = useState("All India Quota");
  const [cCategory, setCCategory] = useState("GEN");
  const [cSeatType, setCSeatType] = useState("Government");
  const [cRound, setCRound] = useState(1);
  const [cOpeningRank, setCOpeningRank] = useState<number | "">("");
  const [cClosingRank, setCClosingRank] = useState<number | "">("");
  const [cOpeningScore, setCOpeningScore] = useState<number | "">("");
  const [cClosingScore, setCClosingScore] = useState<number | "">("");

  // Add College form state
  const [colName, setColName] = useState("");
  const [colState, setColState] = useState("Maharashtra");
  const [colCity, setColCity] = useState("");
  const [colType, setColType] = useState("Government");
  const [colSeats, setColSeats] = useState<number | "">("");
  const [colEstablished, setColEstablished] = useState<number | "">("");
  const [colFee, setColFee] = useState<number | "">("");
  const [colHostel, setColHostel] = useState(true);
  const [colDescription, setColDescription] = useState("");

  // Full colleges list for reference
  const [colleges, setColleges] = useState<any[]>([]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/analytics");
      if (res.ok) setAnalytics(await res.json());

      const colRes = await fetch("/api/colleges");
      if (colRes.ok) setColleges(await colRes.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examType: qExamType,
          subject: qSubject,
          chapter: qChapter,
          topic: qTopic,
          year: qYear,
          difficulty: qDifficulty,
          text: qText,
          options: [qOptA, qOptB, qOptC, qOptD],
          correctOptionIndex: qCorrectIdx,
          explanation: qExplanation,
          bookMapping: qBookChapter ? {
            bookName: qBookName,
            chapter: qBookChapter,
            concept: qTopic,
            pageReference: qPageRef
          } : undefined
        })
      });

      if (res.ok) {
        setSuccessMsg("Academic Question created successfully!");
        setQChapter("");
        setQTopic("");
        setQText("");
        setQOptA("");
        setQOptB("");
        setQOptC("");
        setQOptD("");
        setQExplanation("");
        setQBookChapter("");
        setQPageRef("");
        fetchAnalytics();
        setTimeout(() => setSuccessMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateCutoff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cCollegeId || !cClosingRank || !cClosingScore) return;

    try {
      const res = await fetch("/api/admin/cutoffs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          collegeId: cCollegeId,
          year: cYear,
          quota: cQuota,
          category: cCategory,
          seatType: cSeatType,
          round: cRound,
          openingRank: Number(cOpeningRank) || 1,
          closingRank: Number(cClosingRank),
          openingScore: Number(cOpeningScore) || 720,
          closingScore: Number(cClosingScore)
        })
      });

      if (res.ok) {
        setSuccessMsg("Historical Cutoff benchmark added successfully!");
        setCOpeningRank("");
        setCClosingRank("");
        setCOpeningScore("");
        setCClosingScore("");
        fetchAnalytics();
        setTimeout(() => setSuccessMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateCollege = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!colName || !colCity || !colSeats || !colFee) return;

    try {
      const res = await fetch("/api/admin/colleges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: colName,
          state: colState,
          city: colCity,
          type: colType,
          totalSeats: Number(colSeats),
          established: Number(colEstablished) || 2010,
          feePerAnnum: Number(colFee),
          hostelAvailable: colHostel,
          description: colDescription
        })
      });

      if (res.ok) {
        setSuccessMsg("Medical College added to predict catalog!");
        setColName("");
        setColCity("");
        setColSeats("");
        setColEstablished("");
        setColFee("");
        setColDescription("");
        fetchAnalytics();
        setTimeout(() => setSuccessMsg(""), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 font-sans" id="admin-view">
      {/* SECTION BANNER */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <Settings className="w-6 h-6 text-indigo-400" /> NEET Compass Administrative Suite
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-2xl">
          Authorized panel to analyze student performance metrics, populate the question bank, seed college cutoffs, and manage university databases.
        </p>

        {/* TAB NAVIGATION */}
        <div className="flex flex-wrap gap-2 mt-6 border-b border-slate-800 pb-3 text-xs">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeTab === "dashboard" 
                ? "bg-indigo-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            📈 Overview Analytics
          </button>
          <button
            onClick={() => setActiveTab("add-question")}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeTab === "add-question" 
                ? "bg-indigo-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            📝 Populate Question Bank
          </button>
          <button
            onClick={() => setActiveTab("add-cutoff")}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeTab === "add-cutoff" 
                ? "bg-indigo-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            📊 Seed Cutoff Trends
          </button>
          <button
            onClick={() => setActiveTab("add-college")}
            className={`px-4 py-2 font-bold rounded-xl transition-all ${
              activeTab === "add-college" 
                ? "bg-indigo-600 text-white shadow-lg" 
                : "text-slate-400 hover:text-white bg-[#0F172A] border border-slate-800"
            }`}
          >
            🏫 Manage Colleges List
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center gap-2 text-indigo-400 text-xs">
          <CheckCircle2 className="w-5 h-5" />
          <span>{successMsg}</span>
        </div>
      )}

      {loading ? (
        <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-16 text-center text-gray-400">
          <RefreshCw className="w-8 h-8 mx-auto animate-spin text-emerald-400 mb-3" />
          <p className="text-xs">Compiling administrative database...</p>
        </div>
      ) : activeTab === "dashboard" && analytics ? (
        /* ANALYTICS DASHBOARD */
        <div className="space-y-6">
          {/* Top stats tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#161f2a] border border-[#243347] p-5 rounded-2xl">
              <span className="text-[10px] text-gray-500 uppercase font-bold block">Total Registered Users</span>
              <span className="text-2xl font-black text-white font-mono mt-1 block">{analytics.totalUsers}</span>
            </div>
            <div className="bg-[#161f2a] border border-[#243347] p-5 rounded-2xl">
              <span className="text-[10px] text-gray-500 uppercase font-bold block">Mock Exams Answered</span>
              <span className="text-2xl font-black text-emerald-400 font-mono mt-1 block">{analytics.totalTestsSubmitted}</span>
            </div>
            <div className="bg-[#161f2a] border border-[#243347] p-5 rounded-2xl">
              <span className="text-[10px] text-gray-500 uppercase font-bold block">Average Mock Score</span>
              <span className="text-2xl font-black text-teal-400 font-mono mt-1 block">{analytics.averageScore} / 20</span>
            </div>
            <div className="bg-[#161f2a] border border-[#243347] p-5 rounded-2xl">
              <span className="text-[10px] text-gray-500 uppercase font-bold block">Populated Question Count</span>
              <span className="text-2xl font-black text-white font-mono mt-1 block">{analytics.totalQuestionsCount}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* User Roles Breakdown */}
            <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-[#243347] pb-2">
                User Role Distribution
              </h4>
              <div className="space-y-3 text-xs">
                {Object.entries(analytics.rolesBreakdown).map(([role, val]: any) => (
                  <div key={role}>
                    <div className="flex justify-between mb-1 text-gray-400">
                      <span>{role}s</span>
                      <span className="font-bold text-white">{val}</span>
                    </div>
                    <div className="w-full bg-[#0c1015] h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${Math.min(100, (val / analytics.totalUsers) * 100)}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Geographical Distribution */}
            <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-5">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-[#243347] pb-2">
                Geographical Registrations
              </h4>
              <div className="space-y-3 text-xs">
                {Object.entries(analytics.statesBreakdown).map(([state, val]: any) => (
                  <div key={state}>
                    <div className="flex justify-between mb-1 text-gray-400">
                      <span>{state}</span>
                      <span className="font-bold text-white">{val}</span>
                    </div>
                    <div className="w-full bg-[#0c1015] h-2 rounded-full overflow-hidden">
                      <div className="bg-teal-400 h-full rounded-full" style={{ width: `${Math.min(100, (val / analytics.totalUsers) * 100)}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : activeTab === "add-question" ? (
        /* POPULATE QUESTIONS BANK FORM */
        <form onSubmit={handleCreateQuestion} className="bg-[#161f2a] border border-[#243347] rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-[#243347] pb-2 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-emerald-400" /> New Question Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Exam Type</label>
              <select
                value={qExamType}
                onChange={(e) => setQExamType(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              >
                <option value="NEET">NEET PYQs</option>
                <option value="AIIMS">AIIMS PYQs</option>
                <option value="JEE Main">JEE Main PYQs</option>
                <option value="State PMT">State PMT PYQs</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Subject</label>
              <select
                value={qSubject}
                onChange={(e) => setQSubject(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              >
                <option value="Biology">Biology</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Origin Year</label>
              <input
                type="number"
                required
                value={qYear}
                onChange={(e) => setQYear(Number(e.target.value))}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Difficulty</label>
              <select
                value={qDifficulty}
                onChange={(e) => setQDifficulty(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Syllabus Chapter Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Principals of Inheritance"
                value={qChapter}
                onChange={(e) => setQChapter(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Sub-Topic</label>
              <input
                type="text"
                required
                placeholder="e.g. Law of Segregation"
                value={qTopic}
                onChange={(e) => setQTopic(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-gray-400 mb-1">Question Description / Problem Statement</label>
            <textarea
              required
              rows={3}
              placeholder="Type the actual text of the multiple choice question..."
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Option A</label>
              <input
                type="text"
                required
                value={qOptA}
                onChange={(e) => setQOptA(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Option B</label>
              <input
                type="text"
                required
                value={qOptB}
                onChange={(e) => setQOptB(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Option C</label>
              <input
                type="text"
                required
                value={qOptC}
                onChange={(e) => setQOptC(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Option D</label>
              <input
                type="text"
                required
                value={qOptD}
                onChange={(e) => setQOptD(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Correct Choice Index</label>
              <select
                value={qCorrectIdx}
                onChange={(e) => setQCorrectIdx(Number(e.target.value))}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              >
                <option value={0}>A is Correct</option>
                <option value={1}>B is Correct</option>
                <option value={2}>C is Correct</option>
                <option value={3}>D is Correct</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">NCERT Mapped Book (Optional)</label>
              <input
                type="text"
                value={qBookName}
                onChange={(e) => setQBookName(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">NCERT Book Chapter / Page Ref</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Chapter"
                  value={qBookChapter}
                  onChange={(e) => setQBookChapter(e.target.value)}
                  className="w-1/2 bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Page"
                  value={qPageRef}
                  onChange={(e) => setQPageRef(e.target.value)}
                  className="w-1/2 bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-gray-400 mb-1">Detailed Solution Explanation (Markdown supported)</label>
            <textarea
              required
              rows={3}
              placeholder="Step-by-step mathematical logic or biological citation details..."
              value={qExplanation}
              onChange={(e) => setQExplanation(e.target.value)}
              className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Archive Question into National Bank</span>
          </button>
        </form>
      ) : activeTab === "add-cutoff" ? (
        /* SEED CUTOFFS FORM */
        <form onSubmit={handleCreateCutoff} className="bg-[#161f2a] border border-[#243347] rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-[#243347] pb-2 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-emerald-400" /> New Cutoff Benchmark
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Target College ID</label>
              <select
                value={cCollegeId}
                onChange={(e) => setCCollegeId(e.target.value)}
                required
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              >
                <option value="">Select Target College</option>
                {colleges.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.city})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Quota</label>
              <select
                value={cQuota}
                onChange={(e) => setCQuota(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              >
                <option value="All India Quota">All India Quota</option>
                <option value="State Quota">State Quota</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Origin Year</label>
              <input
                type="number"
                required
                value={cYear}
                onChange={(e) => setCYear(Number(e.target.value))}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Seat Category</label>
              <select
                value={cCategory}
                onChange={(e) => setCCategory(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              >
                <option value="GEN">GEN (General)</option>
                <option value="OBC">OBC (Other Backward)</option>
                <option value="SC">SC (Scheduled Caste)</option>
                <option value="ST">ST (Scheduled Tribe)</option>
                <option value="EWS">EWS (Economically Weak)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Seat Type</label>
              <select
                value={cSeatType}
                onChange={(e) => setCSeatType(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              >
                <option value="Government">Government</option>
                <option value="Private">Private</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Round</label>
              <input
                type="number"
                required
                min="1"
                max="4"
                value={cRound}
                onChange={(e) => setCRound(Number(e.target.value))}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Opening AIR Rank</label>
              <input
                type="number"
                value={cOpeningRank}
                onChange={(e) => setCOpeningRank(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="e.g. 50"
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Closing AIR Rank</label>
              <input
                type="number"
                required
                value={cClosingRank}
                onChange={(e) => setCClosingRank(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="e.g. 1100"
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Opening Score</label>
              <input
                type="number"
                value={cOpeningScore}
                onChange={(e) => setCOpeningScore(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="e.g. 710"
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Closing Score</label>
              <input
                type="number"
                required
                value={cClosingScore}
                onChange={(e) => setCClosingScore(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="e.g. 680"
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Seed Cutoff Metric into AI Matrix</span>
          </button>
        </form>
      ) : (
        /* MANAGE COLLEGES FORM */
        <form onSubmit={handleCreateCollege} className="bg-[#161f2a] border border-[#243347] rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-[#243347] pb-2 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-emerald-400" /> New Medical College Entry
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">College Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Lady Hardinge Medical College"
                value={colName}
                onChange={(e) => setColName(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">State</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Delhi"
                  value={colState}
                  onChange={(e) => setColState(e.target.value)}
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-gray-400 mb-1">City</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. New Delhi"
                  value={colCity}
                  onChange={(e) => setColCity(e.target.value)}
                  className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Seat Type</label>
              <select
                value={colType}
                onChange={(e) => setColType(e.target.value)}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              >
                <option value="Government">Government</option>
                <option value="Private">Private</option>
                <option value="Deemed">Deemed</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Total MBBS Seats</label>
              <input
                type="number"
                required
                value={colSeats}
                onChange={(e) => setColSeats(e.target.value === "" ? "" : Number(e.target.value))}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Established Year</label>
              <input
                type="number"
                required
                value={colEstablished}
                onChange={(e) => setColEstablished(e.target.value === "" ? "" : Number(e.target.value))}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Annual Tuition Fee (₹)</label>
              <input
                type="number"
                required
                value={colFee}
                onChange={(e) => setColFee(e.target.value === "" ? "" : Number(e.target.value))}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-gray-400 mb-1">Hostel Provided</label>
              <select
                value={colHostel ? "true" : "false"}
                onChange={(e) => setColHostel(e.target.value === "true")}
                className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
              >
                <option value="true">Available</option>
                <option value="false">Not Available</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-gray-400 mb-1">College Overview / Infrastructure Description</label>
            <textarea
              required
              rows={3}
              placeholder="Provide a comprehensive profile overview..."
              value={colDescription}
              onChange={(e) => setColDescription(e.target.value)}
              className="w-full bg-[#0c1015] border border-[#243347] rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Medical University Entry</span>
          </button>
        </form>
      )}
    </div>
  );
}
