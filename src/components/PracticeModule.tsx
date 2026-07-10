import React, { useState, useEffect } from "react";
import { Question, Subject, ExamType } from "../types";
import { 
  BookOpen, Clock, AlertCircle, Bookmark, CheckCircle2, 
  XCircle, ArrowRight, RefreshCw, Star, Info, ChevronRight, PlayCircle,
  Sparkles, Award, Cpu, Layers, HelpCircle, ChevronLeft, Calendar, FileText
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PracticeModuleProps {
  userId: string;
}

export default function PracticeModule({ userId }: PracticeModuleProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filtering states
  const [selectedSubject, setSelectedSubject] = useState<Subject | "">("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<"Easy" | "Medium" | "Hard" | "">("");
  const [searchChapter, setSearchChapter] = useState("");

  // Practice state
  const [activeQuestion, setActiveQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [solvedQuestionIds, setSolvedQuestionIds] = useState<{ [id: string]: boolean }>({});
  
  // Timed session state
  const [isTimedSession, setIsTimedSession] = useState(false);
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [sessionAnswers, setSessionAnswers] = useState<{ [qId: string]: number }>({});
  const [sessionTimer, setSessionTimer] = useState(0); // seconds
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionResults, setSessionResults] = useState<any>(null);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);

  // Fetch questions from database
  const fetchQuestions = async () => {
    setLoading(true);
    let url = "/api/questions?";
    if (selectedSubject) url += `subject=${selectedSubject}&`;
    if (selectedDifficulty) url += `difficulty=${selectedDifficulty}&`;
    if (searchChapter) url += `chapter=${searchChapter}&`;

    try {
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setQuestions(data);
      }
    } catch (err) {
      console.error("Failed to load questions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [selectedSubject, selectedDifficulty]);

  const handleSelectOption = (q: Question, idx: number) => {
    if (isAnswered) return;
    setSelectedAnswer(idx);
    setIsAnswered(true);

    // Save logs to server for study statistics
    fetch("/api/study/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        minutes: 2, // 2 minutes average estimated per single MCQ
        activityName: `Solved PYQ (${q.examType}): ${q.chapter}`
      })
    }).catch(err => console.error(err));

    // Track locally that this question is solved
    setSolvedQuestionIds(prev => ({
      ...prev,
      [q.id]: true
    }));
  };

  const handleBookmark = (qId: string) => {
    if (bookmarkedIds.includes(qId)) {
      setBookmarkedIds(prev => prev.filter(id => id !== qId));
    } else {
      setBookmarkedIds(prev => [...prev, qId]);
    }
  };

  // Timed practice actions
  const startTimedSession = (numQ: number) => {
    if (questions.length === 0) return;
    
    // Select a randomized subset of numQ
    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(numQ, questions.length));

    setSessionQuestions(selected);
    setIsTimedSession(true);
    setSessionAnswers({});
    setSessionTimer(0);
    setSessionActive(true);
    setSessionResults(null);
    setActiveQuestionIdx(0);
  };

  useEffect(() => {
    let timerId: any;
    if (sessionActive) {
      timerId = setInterval(() => {
        setSessionTimer(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(timerId);
  }, [sessionActive]);

  const handleSessionAnswer = (qId: string, optionIdx: number) => {
    setSessionAnswers(prev => ({
      ...prev,
      [qId]: optionIdx
    }));
  };

  const finishSession = async () => {
    setSessionActive(false);
    
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    sessionQuestions.forEach((q) => {
      const ans = sessionAnswers[q.id];
      if (ans === undefined || ans === null) skipped++;
      else if (ans === q.correctOptionIndex) {
        correct++;
        setSolvedQuestionIds(prev => ({ ...prev, [q.id]: true }));
      }
      else wrong++;
    });

    const finalScore = (correct * 4) - (wrong * 1);

    setSessionResults({
      score: finalScore,
      correct,
      wrong,
      skipped,
      timeSeconds: sessionTimer
    });

    // Log study time in DB
    try {
      await fetch("/api/study/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          minutes: Math.ceil(sessionTimer / 60) || 5,
          activityName: `Timed Sprint: ${sessionQuestions.length} Questions`
        })
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Group current questions into three distinct streams/columns requested by user
  const jeeMainsQuestions = questions.filter(q => q.examType === ExamType.JEE_MAIN);
  const aiimsJipmerQuestions = questions.filter(q => q.examType === ExamType.AIIMS);
  const statePmtQuestions = questions.filter(q => q.examType === ExamType.STATE_PMT);

  // Helper to open a question in interactive focus mode
  const openQuestionPractice = (q: Question) => {
    setActiveQuestion(q);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  // Helper to navigate within column stream
  const handleNavigateStream = (direction: "prev" | "next") => {
    if (!activeQuestion) return;
    
    // Determine which stream we are practicing
    let currentStream: Question[] = [];
    if (activeQuestion.examType === ExamType.JEE_MAIN) currentStream = jeeMainsQuestions;
    else if (activeQuestion.examType === ExamType.AIIMS) currentStream = aiimsJipmerQuestions;
    else if (activeQuestion.examType === ExamType.STATE_PMT) currentStream = statePmtQuestions;
    else currentStream = questions;

    const currentIdx = currentStream.findIndex(q => q.id === activeQuestion.id);
    if (currentIdx === -1) return;

    let targetIdx = direction === "next" ? currentIdx + 1 : currentIdx - 1;
    if (targetIdx >= 0 && targetIdx < currentStream.length) {
      openQuestionPractice(currentStream[targetIdx]);
    }
  };

  const getSubjectBadgeStyles = (subject: string) => {
    switch (subject) {
      case "Biology":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "Chemistry":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "Physics":
        return "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
  };

  const getDifficultyBadgeStyles = (diff: string) => {
    switch (diff) {
      case "Easy":
        return "bg-teal-500/10 text-teal-400";
      case "Medium":
        return "bg-amber-500/10 text-amber-400";
      case "Hard":
        return "bg-red-500/10 text-red-400";
      default:
        return "bg-slate-500/10 text-slate-400";
    }
  };

  return (
    <div className="space-y-6 font-sans text-slate-300" id="practice-view">
      {/* HEADER BANNER */}
      <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
              <BookOpen className="w-6 h-6 text-indigo-400" /> NEET Target PYQ Workstation
            </h2>
            <p className="text-xs text-slate-400 max-w-2xl">
              Expand your score boundaries. Solve high-yielding question banks arranged side-by-side. Focus on rigorous calculations from JEE, deep conceptual checks from AIIMS/JIPMER, and diverse multi-year State PMT questions.
            </p>
          </div>

          {!isTimedSession && questions.length > 0 && (
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => startTimedSession(5)}
                className="bg-indigo-600/15 hover:bg-indigo-600/25 border border-indigo-500/30 text-indigo-400 px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" /> 5Q Sprint
              </button>
              <button
                onClick={() => startTimedSession(10)}
                className="bg-teal-600/15 hover:bg-teal-600/25 border border-teal-500/30 text-teal-400 px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" /> 10Q Practice Match
              </button>
            </div>
          )}
        </div>
      </div>

      {/* FILTER PANEL */}
      {!isTimedSession && (
        <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1.5">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value as Subject | "")}
                className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-3.5 py-2 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="">All Subjects</option>
                <option value="Biology">Biology</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1.5">Difficulty</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value as any)}
                className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-3.5 py-2 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="md:col-span-1">
              <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1.5">Chapter Search</label>
              <input
                type="text"
                placeholder="Search chapters (e.g. Genetics)..."
                value={searchChapter}
                onChange={(e) => setSearchChapter(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchQuestions()}
                className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-3.5 py-2 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <button
              onClick={fetchQuestions}
              className="bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg hover:shadow-indigo-500/20"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Apply Filters</span>
            </button>
          </div>
        </div>
      )}

      {/* TIMED MODE TIMER BAR */}
      {isTimedSession && (
        <div className="bg-[#1E293B] border border-slate-800 p-4 rounded-xl flex items-center justify-between shadow">
          <div className="flex items-center gap-3">
            <span className="bg-red-500 text-white text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-md animate-pulse">
              Live Mock Practice
            </span>
            <span className="text-white text-xs font-bold">
              Question {activeQuestionIdx + 1} of {sessionQuestions.length}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-slate-300 font-bold bg-[#0F172A] px-3 py-1 border border-slate-800 rounded-lg">
              Time: {Math.floor(sessionTimer / 60)}:{(sessionTimer % 60).toString().padStart(2, "0")}
            </span>
            {sessionActive && (
              <button
                onClick={finishSession}
                className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-1.5 rounded-xl text-xs cursor-pointer transition-colors"
              >
                Submit Answers
              </button>
            )}
          </div>
        </div>
      )}

      {/* CORE WORKSPACE */}
      {loading ? (
        <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-16 text-center text-slate-400 shadow-md">
          <RefreshCw className="w-8 h-8 mx-auto animate-spin text-indigo-400 mb-3" />
          <p className="text-xs">Fetching categorized question libraries...</p>
        </div>
      ) : questions.length === 0 ? (
        <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-16 text-center text-slate-400 shadow-md">
          <AlertCircle className="w-10 h-10 mx-auto text-slate-600 mb-3" />
          <h4 className="text-white font-bold">No questions found matching criteria.</h4>
          <p className="text-xs mt-1">Try resetting chapter filters or select alternate subjects.</p>
        </div>
      ) : isTimedSession ? (
        sessionResults ? (
          /* TIMED RESULTS BOARD */
          <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
            <div className="text-center border-b border-slate-800 pb-6">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
                <CheckCircle2 className="w-7 h-7" />
              </span>
              <h3 className="text-lg font-bold text-white">Sprint Completed Successfully!</h3>
              <p className="text-xs text-slate-400 mt-1">Great effort! Practice metrics are logged into your study calendar.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="bg-[#0F172A] border border-slate-800 p-4 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">NEET Mapped Score</div>
                <div className="text-xl font-black text-white font-mono mt-1">
                  {sessionResults.score} <span className="text-xs text-slate-500">Pts</span>
                </div>
              </div>
              <div className="bg-[#0F172A] border border-slate-800 p-4 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Correct (+4)</div>
                <div className="text-xl font-black text-emerald-400 font-mono mt-1">{sessionResults.correct}</div>
              </div>
              <div className="bg-[#0F172A] border border-slate-800 p-4 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Incorrect (-1)</div>
                <div className="text-xl font-black text-red-400 font-mono mt-1">{sessionResults.wrong}</div>
              </div>
              <div className="bg-[#0F172A] border border-slate-800 p-4 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Time Elapsed</div>
                <div className="text-xl font-black text-teal-400 font-mono mt-1">
                  {Math.floor(sessionResults.timeSeconds / 60)}:{(sessionResults.timeSeconds % 60).toString().padStart(2, "0")}
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setIsTimedSession(false);
                setSessionResults(null);
                fetchQuestions();
              }}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl text-xs transition-all shadow-lg cursor-pointer"
            >
              Back to Column Practice Boards
            </button>
          </div>
        ) : (
          /* ACTIVE TIMED QUESTION WINDOW */
          <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 relative shadow-lg">
            {/* Metadata badges */}
            {sessionQuestions[activeQuestionIdx] && (
              <>
                <div className="flex flex-wrap gap-2 items-center justify-between border-b border-slate-800 pb-4 mb-6">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="bg-indigo-600/10 text-indigo-400 text-[10px] font-bold px-2.5 py-1 rounded-md border border-indigo-500/20">
                      {sessionQuestions[activeQuestionIdx].examType} {sessionQuestions[activeQuestionIdx].year}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md border ${getSubjectBadgeStyles(sessionQuestions[activeQuestionIdx].subject)}`}>
                      {sessionQuestions[activeQuestionIdx].subject}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold truncate max-w-xs">
                      {sessionQuestions[activeQuestionIdx].chapter}
                    </span>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${getDifficultyBadgeStyles(sessionQuestions[activeQuestionIdx].difficulty)}`}>
                    {sessionQuestions[activeQuestionIdx].difficulty}
                  </span>
                </div>

                {/* Question text */}
                <div className="text-white text-sm leading-relaxed mb-6 whitespace-pre-line font-medium bg-[#0F172A] p-4 rounded-xl border border-slate-800">
                  {sessionQuestions[activeQuestionIdx].text}
                </div>

                {/* Options */}
                <div className="space-y-3 mb-6">
                  {sessionQuestions[activeQuestionIdx].options.map((opt, oIdx) => {
                    const isSelected = sessionAnswers[sessionQuestions[activeQuestionIdx].id] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleSessionAnswer(sessionQuestions[activeQuestionIdx].id, oIdx)}
                        className={`w-full p-3.5 border rounded-xl text-xs text-left transition-all flex items-center gap-3 cursor-pointer ${
                          isSelected 
                            ? "bg-indigo-600/15 border-indigo-500 text-indigo-300"
                            : "bg-[#0F172A] border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-[#1E293B]/40"
                        }`}
                      >
                        <span className="w-5 h-5 rounded-lg bg-slate-800 flex items-center justify-center font-bold font-mono text-[10px] border border-slate-700 text-white shrink-0">
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Bottom nav */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <button
                    disabled={activeQuestionIdx === 0}
                    onClick={() => setActiveQuestionIdx(prev => prev - 1)}
                    className="bg-[#0F172A] border border-slate-800 text-slate-300 hover:text-white font-bold px-4 py-2 rounded-xl text-xs disabled:opacity-50 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>

                  {activeQuestionIdx < sessionQuestions.length - 1 ? (
                    <button
                      onClick={() => setActiveQuestionIdx(prev => prev + 1)}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={finishSession}
                      className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors cursor-pointer"
                    >
                      Finish exam
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        )
      ) : (
        /* THREE-COLUMN WORKSPACE BOARD */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* COLUMN 1: JEE MAIN PYQS */}
          <div className="space-y-4">
            {/* Column Header */}
            <div className="p-4 bg-gradient-to-r from-indigo-900/40 to-slate-900/50 border border-indigo-500/20 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xs tracking-wide uppercase">Important JEE Main</h3>
                  <p className="text-[10px] text-slate-400">High-yield numerical practice</p>
                </div>
              </div>
              <span className="bg-indigo-500/10 text-indigo-400 text-[10px] font-bold font-mono px-2 py-0.5 rounded border border-indigo-500/20">
                {jeeMainsQuestions.length} Qs
              </span>
            </div>

            {/* Column Questions List */}
            <div className="space-y-3 max-h-[640px] overflow-y-auto pr-1">
              {jeeMainsQuestions.map((q) => (
                <div
                  key={q.id}
                  onClick={() => openQuestionPractice(q)}
                  className={`p-4 bg-[#1E293B] border rounded-xl transition-all cursor-pointer group hover:border-indigo-500/40 relative overflow-hidden flex flex-col justify-between ${
                    solvedQuestionIds[q.id] ? "border-emerald-500/20 bg-[#1E293B]/70" : "border-slate-800"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex gap-1.5 items-center">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${getSubjectBadgeStyles(q.subject)}`}>
                          {q.subject}
                        </span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${getDifficultyBadgeStyles(q.difficulty)}`}>
                          {q.difficulty}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-semibold font-mono flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {q.year}
                      </span>
                    </div>

                    <h4 className="text-[11px] font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug">
                      {q.chapter} &gt; {q.topic}
                    </h4>

                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {q.text}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-800/60 pt-3.5 mt-4">
                    <span className="text-[10px] text-slate-500 font-mono font-bold">
                      Q-ID: {q.id}
                    </span>

                    <div className="flex items-center gap-2">
                      {solvedQuestionIds[q.id] && (
                        <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Solved
                        </span>
                      )}
                      <span className="text-xs font-bold text-indigo-400 group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                        Solve <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {jeeMainsQuestions.length === 0 && (
                <div className="py-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
                  <HelpCircle className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                  <p className="text-[10px]">No matches for this column filter.</p>
                </div>
              )}
            </div>
          </div>

          {/* COLUMN 2: AIIMS & JIPMER PYQS */}
          <div className="space-y-4">
            {/* Column Header */}
            <div className="p-4 bg-gradient-to-r from-teal-900/40 to-slate-900/50 border border-teal-500/20 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center border border-teal-500/20">
                  <Star className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xs tracking-wide uppercase">AIIMS + JIPMER</h3>
                  <p className="text-[10px] text-slate-400">Elite conceptual problems</p>
                </div>
              </div>
              <span className="bg-teal-500/10 text-teal-400 text-[10px] font-bold font-mono px-2 py-0.5 rounded border border-teal-500/20">
                {aiimsJipmerQuestions.length} Qs
              </span>
            </div>

            {/* Column Questions List */}
            <div className="space-y-3 max-h-[640px] overflow-y-auto pr-1">
              {aiimsJipmerQuestions.map((q) => (
                <div
                  key={q.id}
                  onClick={() => openQuestionPractice(q)}
                  className={`p-4 bg-[#1E293B] border rounded-xl transition-all cursor-pointer group hover:border-teal-500/40 relative overflow-hidden flex flex-col justify-between ${
                    solvedQuestionIds[q.id] ? "border-emerald-500/20 bg-[#1E293B]/70" : "border-slate-800"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex gap-1.5 items-center">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${getSubjectBadgeStyles(q.subject)}`}>
                          {q.subject}
                        </span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${getDifficultyBadgeStyles(q.difficulty)}`}>
                          {q.difficulty}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-semibold font-mono flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {q.year}
                      </span>
                    </div>

                    <h4 className="text-[11px] font-bold text-white group-hover:text-teal-400 transition-colors line-clamp-2 leading-snug">
                      {q.chapter} &gt; {q.topic}
                    </h4>

                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {q.text}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-800/60 pt-3.5 mt-4">
                    <span className="text-[10px] text-slate-500 font-mono font-bold">
                      Q-ID: {q.id}
                    </span>

                    <div className="flex items-center gap-2">
                      {solvedQuestionIds[q.id] && (
                        <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Solved
                        </span>
                      )}
                      <span className="text-xs font-bold text-teal-400 group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                        Solve <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {aiimsJipmerQuestions.length === 0 && (
                <div className="py-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
                  <HelpCircle className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                  <p className="text-[10px]">No matches for this column filter.</p>
                </div>
              )}
            </div>
          </div>

          {/* COLUMN 3: STATE PMT PYQS */}
          <div className="space-y-4">
            {/* Column Header */}
            <div className="p-4 bg-gradient-to-r from-amber-900/40 to-slate-900/50 border border-amber-500/20 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xs tracking-wide uppercase">State PMT</h3>
                  <p className="text-[10px] text-slate-400">Multi-year classic exams</p>
                </div>
              </div>
              <span className="bg-amber-500/10 text-amber-400 text-[10px] font-bold font-mono px-2 py-0.5 rounded border border-amber-500/20">
                {statePmtQuestions.length} Qs
              </span>
            </div>

            {/* Column Questions List */}
            <div className="space-y-3 max-h-[640px] overflow-y-auto pr-1">
              {statePmtQuestions.map((q) => (
                <div
                  key={q.id}
                  onClick={() => openQuestionPractice(q)}
                  className={`p-4 bg-[#1E293B] border rounded-xl transition-all cursor-pointer group hover:border-amber-500/40 relative overflow-hidden flex flex-col justify-between ${
                    solvedQuestionIds[q.id] ? "border-emerald-500/20 bg-[#1E293B]/70" : "border-slate-800"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex gap-1.5 items-center">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${getSubjectBadgeStyles(q.subject)}`}>
                          {q.subject}
                        </span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${getDifficultyBadgeStyles(q.difficulty)}`}>
                          {q.difficulty}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-semibold font-mono flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {q.year}
                      </span>
                    </div>

                    <h4 className="text-[11px] font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug">
                      {q.chapter} &gt; {q.topic}
                    </h4>

                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {q.text}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-800/60 pt-3.5 mt-4">
                    <span className="text-[10px] text-slate-500 font-mono font-bold">
                      Q-ID: {q.id}
                    </span>

                    <div className="flex items-center gap-2">
                      {solvedQuestionIds[q.id] && (
                        <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Solved
                        </span>
                      )}
                      <span className="text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                        Solve <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {statePmtQuestions.length === 0 && (
                <div className="py-12 text-center text-slate-500 border border-dashed border-slate-800 rounded-xl">
                  <HelpCircle className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                  <p className="text-[10px]">No matches for this column filter.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* DETAILED ACTIVE QUESTION MODAL OVERLAY */}
      <AnimatePresence>
        {activeQuestion && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1E293B] border border-slate-800 rounded-2xl w-full max-w-2xl p-6 space-y-6 relative overflow-hidden"
            >
              {/* Decorative accent background */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Modal Header */}
              <div className="flex justify-between items-start gap-4 border-b border-slate-800 pb-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="bg-indigo-600/15 text-indigo-400 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-500/15">
                      {activeQuestion.examType} {activeQuestion.year} PYQ
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getSubjectBadgeStyles(activeQuestion.subject)}`}>
                      {activeQuestion.subject}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${getDifficultyBadgeStyles(activeQuestion.difficulty)}`}>
                      {activeQuestion.difficulty}
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-xs md:text-sm leading-snug">
                    {activeQuestion.chapter} &gt; {activeQuestion.topic}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleBookmark(activeQuestion.id)}
                    className="p-1.5 bg-[#0F172A] hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-amber-400 rounded-lg transition-colors cursor-pointer"
                    title="Bookmark Question"
                  >
                    <Bookmark className={`w-4.5 h-4.5 ${bookmarkedIds.includes(activeQuestion.id) ? "fill-amber-400 text-amber-400" : ""}`} />
                  </button>
                  <button
                    onClick={() => setActiveQuestion(null)}
                    className="p-1.5 bg-[#0F172A] hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Question Text */}
              <div className="bg-[#0F172A] border border-slate-800 rounded-xl p-4 text-white text-xs md:text-sm leading-relaxed whitespace-pre-line font-medium">
                {activeQuestion.text}
              </div>

              {/* Options */}
              <div className="space-y-3">
                {activeQuestion.options.map((opt, oIdx) => {
                  const isSelected = selectedAnswer === oIdx;
                  const isCorrect = oIdx === activeQuestion.correctOptionIndex;

                  let optionStyle = "bg-[#0F172A] border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-[#1E293B]/40";
                  
                  if (isAnswered) {
                    if (isCorrect) {
                      optionStyle = "bg-emerald-500/10 border-emerald-500/50 text-emerald-400 font-semibold";
                    } else if (isSelected) {
                      optionStyle = "bg-red-500/10 border-red-500/50 text-red-400 font-semibold";
                    } else {
                      optionStyle = "bg-[#0F172A]/50 border-slate-800/40 text-slate-500 opacity-60";
                    }
                  } else if (isSelected) {
                    optionStyle = "bg-indigo-600/10 border-indigo-500 text-indigo-300";
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(activeQuestion, oIdx)}
                      className={`w-full p-3 border rounded-xl text-xs text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${optionStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-5 h-5 rounded-lg bg-[#1E293B] flex items-center justify-center font-bold font-mono text-[10px] border border-slate-800 text-white shrink-0">
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span>{opt}</span>
                      </div>

                      {isAnswered && (
                        isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : isSelected ? (
                          <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                        ) : null
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Solutions / NCERT Explanations */}
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-indigo-950/15 border border-indigo-500/15 rounded-xl p-4 space-y-3 text-[11px] md:text-xs"
                >
                  <div className="flex items-center gap-1.5 text-indigo-400 font-bold uppercase tracking-wider">
                    <Info className="w-4 h-4" /> Explanation & High-Yield Mapping
                  </div>
                  <p className="text-slate-300 leading-relaxed whitespace-pre-line">
                    {activeQuestion.explanation}
                  </p>
                  {activeQuestion.bookMapping && (
                    <div className="pt-2 border-t border-slate-800/60 flex flex-wrap justify-between items-center text-[10px] text-slate-400 gap-2">
                      <span className="flex items-center gap-1">
                        <FileText className="w-3 h-3 text-indigo-400" /> Book Mapping: <strong className="text-slate-300">{activeQuestion.bookMapping.bookName}</strong> &gt; <span className="italic">{activeQuestion.bookMapping.chapter}</span>
                      </span>
                      {activeQuestion.bookMapping.pageReference && (
                        <span className="bg-[#0F172A] px-2 py-0.5 rounded font-mono border border-slate-800 text-teal-400">
                          {activeQuestion.bookMapping.pageReference}
                        </span>
                      )}
                    </div>
                  )}
                </motion.div>
              )}

              {/* Stream Navigation Row */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
                <span className="text-[10px] text-slate-500 font-mono font-bold">
                  Q-ID: {activeQuestion.id}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleNavigateStream("prev")}
                    className="bg-[#0F172A] hover:bg-[#1E293B] border border-slate-800 hover:text-white px-3 py-1.5 rounded-xl transition-colors flex items-center gap-0.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>
                  <button
                    onClick={() => handleNavigateStream("next")}
                    className="bg-[#0F172A] hover:bg-[#1E293B] border border-slate-800 hover:text-white px-3 py-1.5 rounded-xl transition-colors flex items-center gap-0.5 cursor-pointer"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
