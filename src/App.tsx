import React, { useState, useEffect } from "react";
import { UserProfile, UserRole } from "./types";
import AuthScreen from "./components/AuthScreen";
import Dashboard from "./components/Dashboard";
import PracticeModule from "./components/PracticeModule";
import MockTestModule from "./components/MockTestModule";
import StudyTrackerModule from "./components/StudyTrackerModule";
import NCERTHighlights from "./components/NCERTHighlights";
import AIDoubtSolver from "./components/AIDoubtSolver";
import CounsellingModule from "./components/CounsellingModule";
import AdminPanel from "./components/AdminPanel";
import GoogleDriveModule from "./components/GoogleDriveModule";

import { 
  Compass, LayoutDashboard, BookOpen, Award, Clock, 
  Brain, Sparkles, Settings, LogOut, Menu, X, Flame, Target, MapPin, User, ChevronDown,
  Download, Smartphone, Monitor, Cloud
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // PWA Install Prompt States
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallBtn, setShowInstallBtn] = useState<boolean>(true);
  const [showInstallModal, setShowInstallModal] = useState<boolean>(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBtn(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    window.addEventListener("appinstalled", () => {
      setDeferredPrompt(null);
      setShowInstallBtn(false);
      console.log("NEET Compass app installed successfully!");
    });

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        setDeferredPrompt(null);
        setShowInstallBtn(false);
      }
    } else {
      setShowInstallModal(true);
    }
  };

  // Edit profile state
  const [editName, setEditName] = useState("");
  const [editState, setEditState] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editScore, setEditScore] = useState(650);

  // Load session from localStorage on startup
  useEffect(() => {
    const savedUser = localStorage.getItem("neet_user");
    const savedToken = localStorage.getItem("neet_token");

    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setToken(savedToken);
        
        // Default to admin tab if user is admin, otherwise dashboard
        if (parsedUser.role === UserRole.ADMIN) {
          setActiveTab("admin");
        } else {
          setActiveTab("dashboard");
        }
      } catch (err) {
        console.error("Failed to parse saved user state", err);
        localStorage.removeItem("neet_user");
        localStorage.removeItem("neet_token");
      }
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: UserProfile, sessionToken: string) => {
    setUser(loggedInUser);
    setToken(sessionToken);
    localStorage.setItem("neet_user", JSON.stringify(loggedInUser));
    localStorage.setItem("neet_token", sessionToken);

    if (loggedInUser.role === UserRole.ADMIN) {
      setActiveTab("admin");
    } else {
      setActiveTab("dashboard");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("neet_user");
    localStorage.removeItem("neet_token");
    setActiveTab("dashboard");
  };

  const handleRefreshUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    localStorage.setItem("neet_user", JSON.stringify(updatedUser));
  };

  const startProfileEdit = () => {
    if (!user) return;
    setEditName(user.name);
    setEditState(user.state);
    setEditCategory(user.category);
    setEditScore(user.targetScore);
    setIsUpdatingProfile(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const res = await fetch("/api/auth/profile/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          name: editName,
          state: editState,
          category: editCategory,
          targetScore: editScore
        })
      });

      if (res.ok) {
        const data = await res.json();
        handleRefreshUser(data.user);
        setIsUpdatingProfile(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!user || !token) {
    return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
  }

  // Define tab navigation elements based on User Role
  const getSidebarTabs = () => {
    const tabs = [];

    // General Student Tabs
    if (user.role !== UserRole.ADMIN) {
      tabs.push(
        { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
        { id: "highlights", label: "NCERT Recall & Flashcards", icon: <Brain className="w-4 h-4" /> },
        { id: "pyqs", label: "PYQs Practice Sprints", icon: <BookOpen className="w-4 h-4" /> },
        { id: "mocks", label: "Mock Test Center", icon: <Award className="w-4 h-4" /> },
        { id: "doubt-solver", label: "AI Doubts & Study Planner", icon: <Sparkles className="w-4 h-4 text-purple-400" /> },
        { id: "tracker", label: "Pomodoro Study Log", icon: <Clock className="w-4 h-4" /> },
        { id: "drive", label: "Google Drive Workspace", icon: <Cloud className="w-4 h-4 text-teal-400" /> },
        { id: "counselling", label: "Predictor & Counselling", icon: <Compass className="w-4 h-4 text-teal-400" /> }
      );
    } else {
      // Admin Tabs
      tabs.push(
        { id: "admin", label: "Admin Suite", icon: <Settings className="w-4 h-4 text-emerald-400" /> },
        { id: "highlights", label: "NCERT Highlights Recall", icon: <Brain className="w-4 h-4" /> },
        { id: "pyqs", label: "PYQs Practice Workspace", icon: <BookOpen className="w-4 h-4" /> },
        { id: "mocks", label: "Mock Tests Sandbox", icon: <Award className="w-4 h-4" /> },
        { id: "drive", label: "Google Drive Workspace", icon: <Cloud className="w-4 h-4 text-teal-400" /> },
        { id: "counselling", label: "Colleges & Predictor", icon: <Compass className="w-4 h-4 text-teal-400" /> }
      );
    }

    return tabs;
  };

  const renderActiveModule = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard user={user} onChangeTab={(tab) => setActiveTab(tab)} onRefreshUser={handleRefreshUser} />;
      case "highlights":
        return <NCERTHighlights />;
      case "pyqs":
        return <PracticeModule userId={user.id} />;
      case "mocks":
        return <MockTestModule userId={user.id} />;
      case "doubt-solver":
        return <AIDoubtSolver />;
      case "tracker":
        return <StudyTrackerModule user={user} onRefreshUser={handleRefreshUser} />;
      case "drive":
        return <GoogleDriveModule />;
      case "counselling":
        return <CounsellingModule />;
      case "admin":
        return user.role === UserRole.ADMIN ? <AdminPanel /> : <Dashboard user={user} onChangeTab={(tab) => setActiveTab(tab)} onRefreshUser={handleRefreshUser} />;
      default:
        return <Dashboard user={user} onChangeTab={(tab) => setActiveTab(tab)} onRefreshUser={handleRefreshUser} />;
    }
  };

  const indianStates = [
    "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Gujarat", "Haryana",
    "Jammu & Kashmir", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
    "Odisha", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal"
  ];

  const categories = ["GEN", "OBC", "SC", "ST", "EWS", "GEN-PwD", "OBC-PwD", "SC-PwD", "ST-PwD"];

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-200 flex flex-col lg:flex-row font-sans" id="app-root-frame">
      {/* MOBILE HEADER */}
      <header className="lg:hidden bg-[#1E293B] border-b border-slate-800 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black">
            <BookOpen className="w-4 h-4" />
          </div>
          <span className="text-white font-bold tracking-tight text-sm">NEET Compass</span>
        </div>
        <div className="flex items-center gap-3">
          {user.streak > 0 && (
            <div className="flex items-center gap-1 bg-[#0F172A]/50 px-3 py-1 rounded-full border border-slate-700 text-xs font-black text-amber-400">
              <Flame className="w-3.5 h-3.5 fill-current text-amber-500" />
              <span>{user.streak}d</span>
            </div>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -250 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -250 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="lg:hidden fixed inset-y-0 left-0 w-64 bg-[#1E293B] border-r border-slate-800 z-50 p-4 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <span className="text-white font-bold tracking-tight text-sm">NEET Compass</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* User overview info */}
              <div className="bg-[#0F172A] border border-slate-800 p-3 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold truncate">{user.name}</span>
                  <span className="bg-indigo-500/20 text-indigo-400 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border border-indigo-500/30">
                    {user.role}
                  </span>
                </div>
                <div className="flex flex-col gap-1 text-[10px] text-slate-400">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-indigo-400" /> {user.state}</span>
                  <span className="flex items-center gap-1"><Target className="w-3 h-3 text-red-400" /> Target: {user.targetScore}/720</span>
                </div>
              </div>

              {/* Navigation Tabs */}
              <nav className="space-y-1">
                {getSidebarTabs().map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                        : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="space-y-2 border-t border-slate-800 pt-4">
              {showInstallBtn && (
                <button
                  onClick={handleInstallClick}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600 hover:text-white border border-indigo-500/20 flex items-center gap-2.5 cursor-pointer transition-all"
                >
                  <Download className="w-4 h-4 shrink-0 text-indigo-400" />
                  <span>Install NEET Compass</span>
                </button>
              )}
              <button
                onClick={startProfileEdit}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800/60 flex items-center gap-2.5 cursor-pointer"
              >
                <User className="w-4 h-4 text-indigo-400" />
                <span>Update Aspirant Info</span>
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/5 flex items-center gap-2.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout Session</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex flex-col justify-between w-64 bg-[#1E293B] border-r border-slate-800 p-5 h-screen sticky top-0 shrink-0">
        <div className="space-y-6">
          {/* Logo Brand */}
          <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-white font-black tracking-tight text-sm block">NEET Compass</span>
              <span className="text-[10px] text-indigo-400 tracking-wider uppercase font-bold font-mono">UG Preparation</span>
            </div>
          </div>

          {/* User Streak and quick stats card */}
          <div className="bg-[#0F172A] border border-slate-800 p-3.5 rounded-xl space-y-3 text-xs relative overflow-hidden">
            <div className="flex justify-between items-center">
              <span className="text-white font-bold truncate max-w-[120px]">{user.name}</span>
              <span className="bg-indigo-500/20 text-indigo-400 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border border-indigo-500/30 uppercase">
                {user.role}
              </span>
            </div>
            
            <div className="space-y-2 border-t border-slate-800/60 pt-2 text-[10px] text-slate-400">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-indigo-400" /> {user.state}</span>
                <span className="font-bold text-slate-200 bg-slate-800 px-1.5 py-0.5 rounded">{user.category}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1"><Target className="w-3 h-3 text-red-400" /> Target score</span>
                <span className="font-bold text-white">{user.targetScore} / 720</span>
              </div>
            </div>

            {user.streak > 0 && (
              <div className="mt-2 pt-2 border-t border-slate-800/60 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">Study Streak</span>
                <div className="flex items-center gap-1 bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20 text-[10px] font-black">
                  <Flame className="w-3.5 h-3.5 fill-current text-amber-500" />
                  <span>{user.streak} Days</span>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1">
            {getSidebarTabs().map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 font-bold"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom utility section */}
        <div className="space-y-2 border-t border-slate-800 pt-4">
          {showInstallBtn && (
            <button
              onClick={handleInstallClick}
              className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600/15 text-indigo-400 hover:bg-indigo-600 hover:text-white border border-indigo-500/20 flex items-center gap-2.5 cursor-pointer transition-all mb-2 shadow"
            >
              <Download className="w-4 h-4 shrink-0 text-indigo-400" />
              <span>Install NEET Compass</span>
            </button>
          )}
          <button
            onClick={startProfileEdit}
            className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800/60 flex items-center gap-2.5 cursor-pointer"
          >
            <User className="w-4 h-4 text-indigo-400" />
            <span>Update Aspirant Info</span>
          </button>
          <button
            onClick={handleLogout}
            className="w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/5 flex items-center gap-2.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout Session</span>
          </button>
        </div>
      </aside>

      {/* MAIN VIEWPORT FRAME */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen max-w-7xl mx-auto w-full relative z-10">
        <div className="pb-24">
          {renderActiveModule()}
        </div>
      </main>

      {/* EDIT ASPIRANT INFO DIALOG MODAL */}
      <AnimatePresence>
        {isUpdatingProfile && (
          <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1E293B] border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4"
            >
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h3 className="text-white font-bold text-sm flex items-center gap-2">
                  <User className="w-4 h-4 text-indigo-400" /> Update Aspirant Criteria
                </h3>
                <button
                  onClick={() => setIsUpdatingProfile(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Display Name</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">State Domicile</label>
                  <select
                    value={editState}
                    onChange={(e) => setEditState(e.target.value)}
                    className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                  >
                    {indianStates.map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Seat Category Selection</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Target Score (NEET UG)</label>
                  <input
                    type="number"
                    min="300"
                    max="720"
                    required
                    value={editScore}
                    onChange={(e) => setEditScore(Number(e.target.value))}
                    className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-3 py-2 text-white text-xs focus:outline-none"
                  />
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsUpdatingProfile(false)}
                    className="w-1/2 bg-[#0F172A] border border-slate-800 text-slate-400 font-bold py-2 rounded-xl text-xs hover:text-white transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 rounded-xl text-xs transition-all shadow-lg cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PWA INSTALLATION INSTRUCTION MODAL */}
      <AnimatePresence>
        {showInstallModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1E293B] border border-slate-800 rounded-2xl w-full max-w-lg p-6 space-y-6 relative overflow-hidden"
            >
              {/* background decoration */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <h3 className="text-white font-bold text-sm flex items-center gap-2">
                  <Download className="w-4 h-4 text-indigo-400" /> Install NEET Compass on Your Device
                </h3>
                <button
                  onClick={() => setShowInstallModal(false)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Add <strong>NEET Compass</strong> to your home screen or desktop apps for an offline-friendly, native full-screen educational workspace experience.
              </p>

              <div className="space-y-4 text-xs">
                {/* Mobile Android / Chrome */}
                <div className="p-3 bg-[#0F172A] border border-slate-800 rounded-xl flex items-start gap-3">
                  <Smartphone className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white mb-0.5">Android / Chrome Mobile</h4>
                    <p className="text-slate-400 leading-relaxed text-[11px]">
                      Tap the browser menu <strong className="text-slate-300">⋮</strong> and select <strong className="text-slate-300">"Add to Home screen"</strong> or <strong className="text-slate-300">"Install app"</strong>.
                    </p>
                  </div>
                </div>

                {/* Mobile iOS / Safari */}
                <div className="p-3 bg-[#0F172A] border border-slate-800 rounded-xl flex items-start gap-3">
                  <Smartphone className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white mb-0.5">iOS (iPhone & iPad) Safari</h4>
                    <p className="text-slate-400 leading-relaxed text-[11px]">
                      Tap the share icon <strong className="text-slate-300">⎙</strong> at the bottom of the screen, scroll down, and select <strong className="text-slate-300">"Add to Home Screen"</strong>.
                    </p>
                  </div>
                </div>

                {/* Desktop PC & macOS */}
                <div className="p-3 bg-[#0F172A] border border-slate-800 rounded-xl flex items-start gap-3">
                  <Monitor className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white mb-0.5">Desktop Chrome / Edge / Firefox</h4>
                    <p className="text-slate-400 leading-relaxed text-[11px]">
                      Click the installation icon inside the browser's address bar (top right, near search bookmarks) or choose <strong className="text-slate-300">"Install NEET Compass..."</strong> from the browser settings menu.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setShowInstallModal(false)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-5 rounded-xl text-xs transition-all shadow-lg cursor-pointer"
                >
                  Got It
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
