import React, { useState, useEffect } from "react";
import { MockTest, TestAttempt, Question } from "../types";
import { 
  Award, Clock, AlertTriangle, ShieldCheck, PlayCircle, ChevronLeft, 
  ChevronRight, RefreshCw, Star, BarChart3, CheckSquare, History
} from "lucide-react";
import { motion } from "motion/react";

interface MockTestModuleProps {
  userId: string;
}

export default function MockTestModule({ userId }: MockTestModuleProps) {
  const [tests, setTests] = useState<MockTest[]>([]);
  const [history, setHistory] = useState<TestAttempt[]>([]);
  const [loading, setLoading] = useState(true);

  // Active Exam state
  const [activeTest, setActiveTest] = useState<MockTest | null>(null);
  const [showInstructions, setShowInstructions] = useState(false);
  const [isExamRunning, setIsExamRunning] = useState(false);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<{ [qId: string]: number }>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [timeRemaining, setTimeRemaining] = useState(0); // seconds
  const [totalDuration, setTotalDuration] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [activeResult, setActiveResult] = useState<TestAttempt | null>(null);

  // Fetch mock tests and history
  const fetchData = async () => {
    setLoading(true);
    try {
      const [testRes, histRes] = await Promise.all([
        fetch("/api/mock-tests"),
        fetch(`/api/mock-tests/history?userId=${userId}`)
      ]);
      if (testRes.ok) setTests(await testRes.json());
      if (histRes.ok) setHistory(await histRes.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [userId]);

  const handleStartExam = (test: MockTest) => {
    setActiveTest(test);
    setShowInstructions(true);
  };

  const handleLaunchExam = () => {
    if (!activeTest) return;
    setShowInstructions(false);
    setIsExamRunning(true);
    setActiveQuestionIdx(0);
    setAnswers({});
    setFlagged([]);
    setTimeRemaining(activeTest.durationMinutes * 60);
    setTotalDuration(activeTest.durationMinutes * 60);
    setActiveResult(null);
  };

  // Live Timer Loop
  useEffect(() => {
    let intervalId: any;
    if (isExamRunning && timeRemaining > 0) {
      intervalId = setInterval(() => {
        setTimeRemaining(t => {
          if (t <= 1) {
            clearInterval(intervalId);
            handleSubmitExam(true); // Auto-submit when time is up
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalId);
  }, [isExamRunning, timeRemaining]);

  const handleOptionSelect = (qId: string, optIdx: number) => {
    setAnswers(prev => ({
      ...prev,
      [qId]: optIdx
    }));
  };

  const handleToggleFlag = (qId: string) => {
    setFlagged(prev => 
      prev.includes(qId) ? prev.filter(id => id !== qId) : [...prev, qId]
    );
  };

  const handleSubmitExam = async (auto = false) => {
    if (!activeTest) return;
    if (!auto && !window.confirm("Are you sure you want to submit your exam answer sheet?")) return;
    
    setSubmitting(true);
    setIsExamRunning(false);

    try {
      const res = await fetch("/api/mock-tests/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          testId: activeTest.id,
          answers,
          timeTakenSeconds: totalDuration - timeRemaining
        })
      });

      if (res.ok) {
        const data = await res.json();
        setActiveResult(data.attempt);
        // Refresh history
        const histRes = await fetch(`/api/mock-tests/history?userId=${userId}`);
        if (histRes.ok) setHistory(await histRes.json());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setActiveTest(null);
    setShowInstructions(false);
    setIsExamRunning(false);
    setActiveResult(null);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // Mock static leaderboard scorers
  const mockLeaderboard = [
    { rank: 1, name: "Prerna Deshmukh", score: 715, state: "Maharashtra", percentile: "99.99%" },
    { rank: 2, name: "Kabir Mehra", score: 705, state: "Rajasthan", percentile: "99.97%" },
    { rank: 3, name: "Ananya Swamy", score: 695, state: "Delhi", percentile: "99.95%" },
    { rank: 4, name: "Yashvardhan Singh", score: 685, state: "Uttar Pradesh", percentile: "99.91%" }
  ];

  return (
    <div className="space-y-6 font-sans" id="mocktests-view">
      {/* EXAM PORTAL IS RUNNING */}
      {isExamRunning && activeTest ? (
        <div className="bg-[#1E293B] border border-slate-800 rounded-2xl overflow-hidden shadow-xl min-h-[500px] flex flex-col md:flex-row">
          {/* Main Question Interface */}
          <div className="flex-1 p-6 space-y-6 flex flex-col justify-between">
            {/* Top Bar info */}
            <div className="flex items-center justify-between border-b border-[#243347] pb-3">
              <div>
                <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded mr-2 uppercase">
                  Active NEET Mock
                </span>
                <span className="text-white text-xs font-bold">{activeTest.title}</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="bg-[#0c1015] border border-red-500/20 text-red-400 text-xs font-mono font-bold px-3 py-1 rounded-xl flex items-center gap-1.5 animate-pulse">
                  <Clock className="w-3.5 h-3.5" /> Time Left: {formatTime(timeRemaining)}
                </span>
              </div>
            </div>

            {/* Question Screen */}
            {(() => {
              const q = activeTest.questions[activeQuestionIdx];
              return (
                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>
                      Question <strong className="text-white font-mono text-sm">{activeQuestionIdx + 1}</strong> of {activeTest.totalQuestions}
                    </span>
                    <span className="bg-[#0c1015] px-2 py-0.5 rounded border border-[#243347]">
                      {q.subject} | NEET {q.difficulty}
                    </span>
                  </div>

                  <p className="text-white text-sm leading-relaxed font-semibold whitespace-pre-line">
                    {q.text}
                  </p>

                  <div className="space-y-3">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = answers[q.id] === oIdx;
                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleOptionSelect(q.id, oIdx)}
                          className={`w-full p-3.5 border rounded-xl text-xs text-left transition-all flex items-center gap-3 cursor-pointer ${
                            isSelected 
                              ? "bg-indigo-500/10 border-indigo-500 text-indigo-300 font-bold" 
                              : "bg-[#0F172A] border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-[#1E293B]"
                          }`}
                        >
                          <span className="w-5 h-5 rounded-lg bg-[#1E293B] flex items-center justify-center font-bold text-[10px] border border-slate-800 text-white">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Bottom Actions */}
            <div className="flex justify-between items-center pt-4 border-t border-[#243347] mt-6">
              <button
                onClick={() => handleToggleFlag(activeTest.questions[activeQuestionIdx].id)}
                className={`px-4 py-2 border rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  flagged.includes(activeTest.questions[activeQuestionIdx].id)
                    ? "bg-amber-500/10 border-amber-500 text-amber-400"
                    : "bg-[#0c1015] border-[#243347] text-gray-400 hover:text-white"
                }`}
              >
                ★ Flag for Review
              </button>

              <div className="flex gap-2">
                <button
                  disabled={activeQuestionIdx === 0}
                  onClick={() => setActiveQuestionIdx(prev => prev - 1)}
                  className="bg-[#0c1015] hover:bg-[#121921] border border-[#243347] text-white px-4 py-2 rounded-xl text-xs font-bold disabled:opacity-30 cursor-pointer"
                >
                  Previous
                </button>

                {activeQuestionIdx < activeTest.questions.length - 1 ? (
                  <button
                    onClick={() => setActiveQuestionIdx(prev => prev + 1)}
                    className="bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    onClick={() => handleSubmitExam(false)}
                    className="bg-red-500 hover:bg-red-400 text-white px-5 py-2 rounded-xl text-xs font-extrabold shadow-lg cursor-pointer animate-pulse"
                  >
                    Submit Exam Sheet
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar Navigation Grid */}
          <div className="w-full md:w-64 bg-[#0c1015]/60 border-l border-[#243347] p-5 space-y-6">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">OMR Grid Navigator</h4>
              <div className="grid grid-cols-5 gap-2">
                {activeTest.questions.map((q, qIdx) => {
                  const isAnswered = answers[q.id] !== undefined;
                  const isFlagged = flagged.includes(q.id);
                  const isActive = qIdx === activeQuestionIdx;

                  let btnClass = "bg-[#161f2a] border-[#243347] text-gray-400";
                  if (isActive) btnClass = "bg-emerald-500 border-emerald-400 text-white font-bold ring-2 ring-emerald-500/20";
                  else if (isFlagged) btnClass = "bg-amber-500/20 border-amber-500/40 text-amber-400";
                  else if (isAnswered) btnClass = "bg-teal-500/20 border-teal-500/40 text-teal-400";

                  return (
                    <button
                      key={qIdx}
                      onClick={() => setActiveQuestionIdx(qIdx)}
                      className={`w-9 h-9 text-xs font-semibold rounded-lg border transition-all text-center flex items-center justify-center cursor-pointer ${btnClass}`}
                    >
                      {qIdx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[#243347] space-y-2 text-[11px] text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-emerald-500 rounded" />
                <span>Active Question</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-teal-500/20 border border-teal-500/40 rounded" />
                <span>Answered (Saved in OMR)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-amber-500/20 border border-amber-500/40 rounded" />
                <span>Flagged for review</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#161f2a] border border-[#243347] rounded" />
                <span>Not Attempted</span>
              </div>
            </div>
          </div>
        </div>
      ) : activeResult ? (
        /* RESULTS INTERFACE SHOWING SCORE */
        <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-6 md:p-8 space-y-6">
          <div className="text-center">
            <span className="inline-flex items-center justify-center w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-full mb-3 border border-emerald-500/20">
              <Award className="w-8 h-8" />
            </span>
            <h3 className="text-xl md:text-2xl font-bold text-white">Mock Allotment Report</h3>
            <p className="text-xs text-gray-400 mt-1"> NEET Marking Rules Mapped: +4 for Correct, -1 for Incorrect.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#0c1015] border border-[#243347] p-5 rounded-xl text-center">
              <div className="text-gray-500 text-[10px] uppercase font-bold">Total Pts Score</div>
              <div className="text-3xl font-black text-white font-mono mt-1">
                {activeResult.score} <span className="text-xs text-gray-400 font-normal">/ {activeResult.totalQuestions * 4}</span>
              </div>
            </div>
            <div className="bg-[#0c1015] border border-[#243347] p-5 rounded-xl text-center">
              <div className="text-gray-500 text-[10px] uppercase font-bold">Accuracy Ratio</div>
              <div className="text-3xl font-black text-emerald-400 font-mono mt-1">
                {activeResult.correctAnswers} <span className="text-xs text-gray-400 font-normal">Correct</span>
              </div>
            </div>
            <div className="bg-[#0c1015] border border-[#243347] p-5 rounded-xl text-center">
              <div className="text-gray-500 text-[10px] uppercase font-bold">Negative Deductions</div>
              <div className="text-3xl font-black text-red-400 font-mono mt-1">
                -{activeResult.wrongAnswers} <span className="text-xs text-gray-400 font-normal">Pts</span>
              </div>
            </div>
            <div className="bg-[#0c1015] border border-[#243347] p-5 rounded-xl text-center">
              <div className="text-gray-500 text-[10px] uppercase font-bold">Skipped (0 pts)</div>
              <div className="text-3xl font-black text-teal-400 font-mono mt-1">{activeResult.unattempted}</div>
            </div>
          </div>

          <div className="p-4 bg-[#0c1015] border border-[#243347] rounded-xl flex items-center justify-between text-xs">
            <span className="text-gray-400">Velocity metrics:</span>
            <strong className="text-white">
              {Math.round(activeResult.timeTakenSeconds / activeResult.totalQuestions)} seconds average spent per question
            </strong>
          </div>

          <button
            onClick={handleReset}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 rounded-xl text-xs transition-all shadow-lg cursor-pointer"
          >
            Return to Mock Exams Portal
          </button>
        </div>
      ) : showInstructions && activeTest ? (
        /* INSTRUCTIONS PAGE before exam starts */
        <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-6 md:p-8 space-y-6">
          <div className="border-b border-[#243347] pb-4">
            <h3 className="text-lg font-bold text-white">{activeTest.title}</h3>
            <p className="text-xs text-gray-400 mt-1">{activeTest.description}</p>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Crucial Examination Rules
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                <span><strong>Duration:</strong> You have {activeTest.durationMinutes} minutes to resolve {activeTest.totalQuestions} Questions.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                <span><strong>Marking Scheme:</strong> Correct answers yield <strong className="text-emerald-400">+4 marks</strong>. Incorrect selections deduct <strong className="text-red-400">-1 mark</strong>. Unattempted questions yield 0.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                <span><strong>Persistence:</strong> Once launched, do not refresh or change browser tabs to maintain exam integrity. Auto-submit initiates once the clock expires.</span>
              </li>
            </ul>
          </div>

          <div className="flex gap-3 pt-4 border-t border-[#243347]">
            <button
              onClick={handleReset}
              className="flex-1 bg-[#0c1015] hover:bg-[#121921] border border-[#243347] text-gray-400 font-bold py-3 rounded-xl text-xs transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleLaunchExam}
              className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <PlayCircle className="w-4.5 h-4.5" />
              <span>Launch NEET Mock OMR Sheet</span>
            </button>
          </div>
        </div>
      ) : (
        /* STANDARD CATLOG SCREEN */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Mock Catalog */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Available National Mocks</h3>
            
            <div className="space-y-4">
              {tests.map((test) => (
                <div key={test.id} className="bg-[#1E293B] border border-slate-800 rounded-2xl p-5 hover:border-indigo-500/20 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-md">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-white">{test.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-lg">{test.description}</p>
                    <div className="flex gap-3 text-[10px] text-slate-400 font-semibold font-mono">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-indigo-400" /> {test.durationMinutes} mins</span>
                      <span className="flex items-center gap-1"><CheckSquare className="w-3.5 h-3.5 text-teal-400" /> {test.totalQuestions} Questions</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleStartExam(test)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1 shrink-0 cursor-pointer shadow"
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>Launch Test</span>
                  </button>
                </div>
              ))}
            </div>

            {/* Past attempts history */}
            <div className="pt-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
                <History className="w-4 h-4 text-emerald-400" /> Previous attempts log
              </h3>
              
              {history.length === 0 ? (
                <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-8 text-center text-gray-400 text-xs">
                  No mock examinations submitted yet. Initiate your first target syllabus test to see results!
                </div>
              ) : (
                <div className="bg-[#161f2a] border border-[#243347] rounded-2xl overflow-hidden text-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-[#0c1015]/60 border-b border-[#243347] text-gray-500 font-bold uppercase tracking-wider">
                          <th className="p-3">Test Title</th>
                          <th className="p-3">Score</th>
                          <th className="p-3 text-center">Correct/Wrong</th>
                          <th className="p-3 text-right">Attempt Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#243347] text-gray-300">
                        {history.map((hist, idx) => (
                          <tr key={idx} className="hover:bg-[#1c2937]/30">
                            <td className="p-3 font-semibold text-white">{hist.testTitle}</td>
                            <td className="p-3 font-mono font-bold text-emerald-400">{hist.score} Pts</td>
                            <td className="p-3 text-center font-semibold font-mono">
                              <span className="text-emerald-400">{hist.correctAnswers}</span> / <span className="text-red-400">{hist.wrongAnswers}</span>
                            </td>
                            <td className="p-3 text-right text-gray-500 font-mono">
                              {new Date(hist.completedAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Leaderboards */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-emerald-400" /> NEET Compass Leaderboard
            </h3>

            <div className="bg-[#161f2a] border border-[#243347] rounded-2xl p-4 space-y-3 shadow-md">
              {mockLeaderboard.map((item) => (
                <div key={item.rank} className="flex items-center justify-between p-2.5 bg-[#0c1015] rounded-xl border border-[#243347]">
                  <div className="flex items-center gap-3">
                    <span className={`w-6 h-6 rounded-lg font-mono font-bold text-[10px] flex items-center justify-center ${
                      item.rank === 1 ? "bg-amber-500 text-black font-black" :
                      item.rank === 2 ? "bg-slate-300 text-black" : "bg-orange-600 text-white"
                    }`}>
                      #{item.rank}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">{item.name}</div>
                      <div className="text-[10px] text-gray-500">{item.state} | {item.percentile}</div>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-bold text-emerald-400">
                    {item.score} Pts
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
