import React, { useState, useEffect } from "react";
import { UserProfile } from "../types";
import { 
  Target, CheckSquare, Square, Plus, Trash2, 
  Sparkles, Clock, Zap, CheckCircle2, AlertCircle, RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DailyStudyGoalsProps {
  user: UserProfile;
  onRefreshUser: (updatedUser: UserProfile) => void;
}

interface LocalTask {
  id: string;
  text: string;
  subject: "Biology" | "Chemistry" | "Physics" | "General";
  durationMinutes: number;
  completed: boolean;
  synced: boolean;
}

export default function DailyStudyGoals({ user, onRefreshUser }: DailyStudyGoalsProps) {
  const [tasks, setTasks] = useState<LocalTask[]>([]);
  const [targetHours, setTargetHours] = useState<number>(5); // Default 5 hours target
  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskSubject, setNewTaskSubject] = useState<"Biology" | "Chemistry" | "Physics" | "General">("Biology");
  const [newTaskDuration, setNewTaskDuration] = useState<number>(30); // minutes
  const [isSyncing, setIsSyncing] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Load target hours & tasks from localStorage
  useEffect(() => {
    const savedTarget = localStorage.getItem(`neet_target_hours_${user.id}`);
    if (savedTarget) {
      setTargetHours(Number(savedTarget));
    }

    const savedTasks = localStorage.getItem(`neet_tasks_${user.id}`);
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error("Failed to load saved tasks", e);
      }
    } else {
      // Default prepopulated goals for a brand new day/user
      const defaultTasks: LocalTask[] = [
        {
          id: "task-1",
          text: "Review high-yield Botany chapter (Plant Kingdom) in NCERT",
          subject: "Biology",
          durationMinutes: 60,
          completed: false,
          synced: false
        },
        {
          id: "task-2",
          text: "Solve 15 Electrostatics PYQs with study timer",
          subject: "Physics",
          durationMinutes: 45,
          completed: false,
          synced: false
        },
        {
          id: "task-3",
          text: "Revise Inorganic exception tables (D & F Block elements)",
          subject: "Chemistry",
          durationMinutes: 30,
          completed: false,
          synced: false
        }
      ];
      setTasks(defaultTasks);
      localStorage.setItem(`neet_tasks_${user.id}`, JSON.stringify(defaultTasks));
    }
  }, [user.id]);

  // Save tasks helper
  const saveTasksToLocal = (updatedTasks: LocalTask[]) => {
    setTasks(updatedTasks);
    localStorage.setItem(`neet_tasks_${user.id}`, JSON.stringify(updatedTasks));
  };

  // Change target hours
  const handleUpdateTargetHours = (hours: number) => {
    const clampedHours = Math.max(1, Math.min(16, hours));
    setTargetHours(clampedHours);
    localStorage.setItem(`neet_target_hours_${user.id}`, clampedHours.toString());
  };

  // Add custom task
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;

    const newTask: LocalTask = {
      id: `task-${Date.now()}`,
      text: newTaskText.trim(),
      subject: newTaskSubject,
      durationMinutes: newTaskDuration,
      completed: false,
      synced: false
    };

    const updated = [newTask, ...tasks];
    saveTasksToLocal(updated);
    setNewTaskText("");
    setShowForm(false);
    
    setSuccessMessage(`Goal added: "${newTask.text}"`);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  // Delete task
  const handleDeleteTask = (taskId: string) => {
    const updated = tasks.filter(t => t.id !== taskId);
    saveTasksToLocal(updated);
  };

  // Toggle complete state & offer live syncing to the Study Tracker
  const handleToggleTaskComplete = async (task: LocalTask) => {
    const wasCompleted = task.completed;
    const isNowCompleted = !wasCompleted;

    // Update locally first
    const updatedTasks = tasks.map(t => {
      if (t.id === task.id) {
        return { ...t, completed: isNowCompleted };
      }
      return t;
    });
    saveTasksToLocal(updatedTasks);

    // If checked off and not synced yet, automatically push to server logs!
    if (isNowCompleted && !task.synced) {
      setIsSyncing(task.id);
      try {
        const res = await fetch("/api/study/log", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user.id,
            minutes: task.durationMinutes,
            activityName: `Goal Accomplished: ${task.text} (${task.subject})`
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

            // Mark as synced locally
            const syncedTasks = updatedTasks.map(t => {
              if (t.id === task.id) {
                return { ...t, synced: true };
              }
              return t;
            });
            saveTasksToLocal(syncedTasks);

            setSuccessMessage(`✨ Synced ${task.durationMinutes}m to your study log & streak updated!`);
            setTimeout(() => setSuccessMessage(null), 4000);
          }
        }
      } catch (err) {
        console.error("Failed to sync study minutes to backend", err);
      } finally {
        setIsSyncing(null);
      }
    }
  };

  // Compute stats
  const actualMinutes = user.totalStudyMinutes || 0;
  const targetMinutes = targetHours * 60;
  const targetPercent = Math.min(100, Math.round((actualMinutes / targetMinutes) * 100));

  const completedTasksCount = tasks.filter(t => t.completed).length;
  const totalTasksCount = tasks.length;

  const subjectColors = {
    Biology: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    Physics: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    Chemistry: "text-teal-400 bg-teal-500/10 border-teal-500/20",
    General: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
  };

  return (
    <div className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 shadow-lg space-y-6" id="daily-goals-container">
      
      {/* HEADER BAR */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Target className="w-4 h-4" /> Customized Learning Sprint
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">
            Daily Study Goals & Milestones
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Accomplish milestones to log active minutes and secure your study streak automatically.
          </p>
        </div>

        {/* GOAL CONFIGURATOR */}
        <div className="flex items-center gap-3 bg-[#0F172A] border border-slate-800 px-3.5 py-2 rounded-xl shrink-0">
          <span className="text-xs font-semibold text-slate-400">Target:</span>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handleUpdateTargetHours(targetHours - 1)}
              className="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center text-xs transition-colors cursor-pointer"
              title="Decrease Target Hour"
            >
              -
            </button>
            <span className="text-sm font-black font-mono text-white w-12 text-center">
              {targetHours} Hrs
            </span>
            <button 
              onClick={() => handleUpdateTargetHours(targetHours + 1)}
              className="w-6 h-6 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center text-xs transition-colors cursor-pointer"
              title="Increase Target Hour"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* PROGRESS DISPLAY SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* PROGRESS METERS */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-xs font-bold text-slate-400 block mb-0.5">Hour Progression</span>
              <div className="text-2xl font-black text-white font-mono flex items-baseline gap-1.5">
                {(actualMinutes / 60).toFixed(1)} <span className="text-sm font-medium text-slate-400">/ {targetHours} Hrs completed</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-slate-400 block mb-0.5">Completion</span>
              <span className="text-xl font-black text-indigo-400 font-mono">{targetPercent}%</span>
            </div>
          </div>

          {/* PROGRESS BAR TRACK */}
          <div className="w-full bg-[#0F172A] h-3.5 rounded-full overflow-hidden border border-slate-800/80 p-0.5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${targetPercent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-gradient-to-r from-indigo-500 to-teal-400 h-full rounded-full relative"
            >
              {targetPercent >= 10 && (
                <div className="absolute right-1 top-0 bottom-0 w-1 h-1 bg-white rounded-full my-auto animate-ping" />
              )}
            </motion.div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-400 bg-[#0F172A]/40 p-2.5 rounded-xl border border-slate-800/50">
            <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>
              Each completed goal below instantly syncs with your official Pomodoro Study Logs.
            </span>
          </div>
        </div>

        {/* TASK SUMMARY MINI CARD */}
        <div className="bg-[#0F172A]/40 border border-slate-800 p-4 rounded-xl flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-bold text-slate-400">Task Checklist</span>
              <h4 className="text-white font-extrabold text-lg mt-0.5">
                {completedTasksCount} <span className="text-slate-400 font-normal">of</span> {totalTasksCount}
              </h4>
            </div>
            <div className="text-3xl">🎯</div>
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">
              <span>Goal Success Rate</span>
              <span>{totalTasksCount ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0}%</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-teal-400 h-full transition-all duration-500" 
                style={{ width: `${totalTasksCount ? (completedTasksCount / totalTasksCount) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* FEEDBACK FEED & MESSAGES */}
      <AnimatePresence mode="wait">
        {successMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-xs text-indigo-300 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TASK LIST SECTION */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" /> Active study milestones
          </h4>
          
          <button
            onClick={() => setShowForm(!showForm)}
            className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 cursor-pointer bg-[#0F172A] border border-slate-800 px-3 py-1.5 rounded-xl hover:bg-slate-800"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showForm ? "Cancel" : "Add Goal"}</span>
          </button>
        </div>

        {/* INLINE FORM TO ADD GOAL */}
        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleAddTask}
              className="overflow-hidden bg-[#0F172A] border border-slate-800 rounded-xl p-4 space-y-3"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-6">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Task Description</label>
                  <input
                    type="text"
                    required
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    placeholder="e.g. Revise Chemical Bonding Exceptions"
                    className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Subject</label>
                  <select
                    value={newTaskSubject}
                    onChange={(e) => setNewTaskSubject(e.target.value as any)}
                    className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-3 py-2 text-white text-xs focus:outline-none"
                  >
                    <option value="Biology">Biology</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Est. Time (min)</label>
                  <select
                    value={newTaskDuration}
                    onChange={(e) => setNewTaskDuration(Number(e.target.value))}
                    className="w-full bg-[#1E293B] border border-slate-700 rounded-lg px-3 py-2 text-white text-xs focus:outline-none"
                  >
                    <option value={15}>15 mins</option>
                    <option value={30}>30 mins</option>
                    <option value={45}>45 mins</option>
                    <option value={60}>60 mins</option>
                    <option value={90}>90 mins</option>
                    <option value={120}>120 mins</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create Goal</span>
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* LIST VIEW OF GOALS */}
        <div className="space-y-2">
          {tasks.length === 0 ? (
            <div className="text-center py-6 text-slate-400 bg-[#0F172A]/20 border border-dashed border-slate-800 rounded-xl text-xs">
              <AlertCircle className="w-5 h-5 mx-auto mb-2 text-slate-500" />
              <span>No custom study goals scheduled. Add one above to kick off your day!</span>
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {tasks.map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 transition-all ${
                    task.completed 
                      ? "bg-slate-800/30 border-slate-800/80 opacity-60" 
                      : "bg-[#0F172A]/40 border-slate-800/85 hover:border-slate-700/80"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      onClick={() => handleToggleTaskComplete(task)}
                      disabled={isSyncing === task.id}
                      className="text-slate-400 hover:text-white shrink-0 transition-colors cursor-pointer disabled:opacity-50"
                      title={task.completed ? "Mark Incomplete" : "Mark Complete"}
                    >
                      {isSyncing === task.id ? (
                        <RefreshCw className="w-5 h-5 animate-spin text-indigo-400" />
                      ) : task.completed ? (
                        <CheckSquare className="w-5 h-5 text-indigo-500" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>
                    
                    <div className="min-w-0">
                      <p className={`text-xs text-white font-medium truncate ${task.completed ? "line-through text-slate-500 font-normal" : ""}`}>
                        {task.text}
                      </p>
                      
                      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                        {/* Subject Tag */}
                        <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded border ${subjectColors[task.subject] || "text-slate-400 border-slate-800 bg-slate-800/20"}`}>
                          {task.subject}
                        </span>
                        
                        {/* Estimated Time */}
                        <span className="text-[9px] font-semibold text-slate-500 font-mono flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {task.durationMinutes}m
                        </span>

                        {/* Sync Status Badge */}
                        {task.synced && (
                          <span className="text-[9px] font-bold text-teal-400 bg-teal-500/10 border border-teal-500/10 px-2 py-0.5 rounded flex items-center gap-0.5">
                            Synced
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800/80 transition-all shrink-0 cursor-pointer"
                    title="Delete Goal"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>

    </div>
  );
}
