import React, { useState } from "react";
import { UserRole, UserProfile } from "../types";
import { LogIn, UserPlus, ShieldAlert, CheckCircle2, Award, BookOpen } from "lucide-react";
import { motion } from "motion/react";

interface AuthScreenProps {
  onLoginSuccess: (user: UserProfile, token: string) => void;
}

export default function AuthScreen({ onLoginSuccess }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [state, setState] = useState("Maharashtra");
  const [category, setCategory] = useState("GEN");
  const [targetScore, setTargetScore] = useState(650);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showDemoCreds, setShowDemoCreds] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const url = isLogin ? "/api/auth/login" : "/api/auth/signup";
    const body = isLogin 
      ? { email, password, role }
      : { name, email, password, role, state, category, targetScore, targetYear: 2027 };

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      onLoginSuccess(data.user, data.token);
    } catch (err: any) {
      setError(err.message || "Failed to authenticate.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (demoRole: string) => {
    let demoEmail = "student@neetcompass.com";
    if (demoRole === "Admin") demoEmail = "admin@neetcompass.com";
    if (demoRole === "Teacher") demoEmail = "teacher@neetcompass.com";
    if (demoRole === "Mentor") demoEmail = "mentor@neetcompass.com";

    setEmail(demoEmail);
    setPassword("password");
    setRole(demoRole as UserRole);
    setIsLogin(true);
  };

  const indianStates = [
    "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Gujarat", "Haryana",
    "Jammu & Kashmir", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
    "Odisha", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal"
  ];

  const categories = ["GEN", "OBC", "SC", "ST", "EWS", "GEN-PwD", "OBC-PwD", "SC-PwD", "ST-PwD"];

  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center p-4 md:p-8 font-sans" id="auth-screen">
      {/* Visual background accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-500/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-[#1E293B] border border-slate-800 rounded-2xl shadow-xl overflow-hidden relative z-10 p-6 md:p-8"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 mb-3 border border-indigo-500/30">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">NEET Compass</h1>
          <p className="text-slate-400 text-sm mt-1">Navigate your journey to the premier medical colleges</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-2 text-red-400 text-xs">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Tab Selection */}
        <div className="flex bg-[#0F172A] rounded-xl p-1 mb-6 border border-slate-800">
          <button
            onClick={() => { setIsLogin(true); setError(null); }}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              isLogin ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(null); }}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              !isLogin ? "bg-indigo-600 text-white shadow" : "text-slate-400 hover:text-white"
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="aarav@example.com"
              className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Role selector */}
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Select Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            >
              <option value={UserRole.STUDENT}>Student</option>
              <option value={UserRole.TEACHER}>Teacher / Educator</option>
              <option value={UserRole.MENTOR}>Mentor</option>
              <option value={UserRole.ADMIN}>Platform Admin</option>
            </select>
          </div>

          {/* Sign Up Fields */}
          {!isLogin && (
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Home State</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  {indianStates.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-medium text-slate-400 mb-1">Target NEET Score (out of 720)</label>
                <input
                  type="number"
                  min="300"
                  max="720"
                  value={targetScore}
                  onChange={(e) => setTargetScore(Number(e.target.value))}
                  className="w-full bg-[#0F172A] border border-slate-800 rounded-xl px-4 py-2 text-white text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 text-sm mt-6 cursor-pointer"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isLogin ? (
              <>
                <LogIn className="w-4 h-4" />
                <span>Sign In to Dashboard</span>
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                <span>Initialize Student Account</span>
              </>
            )}
          </button>
        </form>

        {/* DEMO ACCOUNTS DRAWER */}
        {showDemoCreds && (
          <div className="mt-8 pt-6 border-t border-slate-800 text-left">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-indigo-400 tracking-wider uppercase flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Quick Demo Accounts
              </span>
              <button 
                onClick={() => setShowDemoCreds(false)}
                className="text-[10px] text-slate-500 hover:text-white underline cursor-pointer"
              >
                Hide
              </button>
            </div>
            <p className="text-[11px] text-slate-400 mb-3">
              For direct examination of features across roles, click any badge below. Standard password is <code className="text-white bg-[#0F172A] px-1 py-0.5 rounded">password</code>.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleDemoLogin("Student")}
                className="bg-[#0F172A] hover:bg-[#1E293B] border border-slate-800 hover:border-indigo-500/50 text-xs text-white p-2 rounded-lg text-left transition-all"
              >
                <div className="font-semibold text-indigo-400">Student Account</div>
                <div className="text-[10px] text-slate-400 truncate">student@neetcompass.com</div>
              </button>
              <button
                onClick={() => handleDemoLogin("Admin")}
                className="bg-[#0F172A] hover:bg-[#1E293B] border border-slate-800 hover:border-red-500/50 text-xs text-white p-2 rounded-lg text-left transition-all"
              >
                <div className="font-semibold text-red-400">Admin Panel</div>
                <div className="text-[10px] text-slate-400 truncate">admin@neetcompass.com</div>
              </button>
              <button
                onClick={() => handleDemoLogin("Teacher")}
                className="bg-[#0F172A] hover:bg-[#1E293B] border border-slate-800 hover:border-purple-500/50 text-xs text-white p-2 rounded-lg text-left transition-all"
              >
                <div className="font-semibold text-purple-400">Teacher View</div>
                <div className="text-[10px] text-slate-400 truncate">teacher@neetcompass.com</div>
              </button>
              <button
                onClick={() => handleDemoLogin("Mentor")}
                className="bg-[#0F172A] hover:bg-[#1E293B] border border-slate-800 hover:border-blue-500/50 text-xs text-white p-2 rounded-lg text-left transition-all"
              >
                <div className="font-semibold text-blue-400">Mentor View</div>
                <div className="text-[10px] text-slate-400 truncate">mentor@neetcompass.com</div>
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
