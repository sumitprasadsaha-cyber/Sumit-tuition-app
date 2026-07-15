import React, { useState, useMemo } from "react";
import { 
  Calendar, 
  TrendingUp, 
  CheckCircle2, 
  BookOpen, 
  Award, 
  AlertCircle,
  Clock,
  Maximize2,
  Minimize2,
  ChevronRight,
  GraduationCap
} from "lucide-react";
import { motion } from "motion/react";
import { Student } from "../types";

interface StudentDashboardProps {
  student: Student;
  onSelectSubject: (subject: string) => void;
  onNavigateToTab: (tab: "Settings") => void;
}

type TileSize = "sm" | "md" | "lg";

export default function StudentDashboard({ 
  student, 
  onSelectSubject,
  onNavigateToTab 
}: StudentDashboardProps) {
  // Tile sizes state
  const [attendanceSize, setAttendanceSize] = useState<TileSize>("md");
  const [subjectSizes, setSubjectSizes] = useState<Record<string, TileSize>>(() => {
    const initial: Record<string, TileSize> = {};
    student.enrolledSubjects.forEach(sub => {
      initial[sub] = "md";
    });
    return initial;
  });

  const handleSetSubjectSize = (subject: string, size: TileSize) => {
    setSubjectSizes(prev => ({
      ...prev,
      [subject]: size
    }));
  };

  // Compute attendance stats
  const attendanceStats = useMemo(() => {
    const records = Object.values(student.attendance).filter(r => r !== "na");
    const total = records.length;
    const presents = records.filter(r => r === true).length;
    const rate = total > 0 ? Math.round((presents / total) * 100) : 100;
    return { presents, total, rate };
  }, [student.attendance]);

  // Compute subject progress stats
  const subjectProgress = useMemo(() => {
    return student.enrolledSubjects.map(sub => {
      const notes = student.notes[sub] || [];
      const total = notes.length;
      const completed = notes.filter(n => n.isCompleted).length;
      const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
      return {
        name: sub,
        total,
        completed,
        rate,
        notes
      };
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [student.enrolledSubjects, student.notes]);

  // Calendar history for attendance card
  const recentAttendance = useMemo(() => {
    const dates = ["2026-07-14", "2026-07-13", "2026-07-12", "2026-07-11", "2026-07-10", "2026-07-09", "2026-07-08"];
    return dates.map(date => {
      const dateObj = new Date(date);
      const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const dayName = dayNames[dateObj.getDay()];
      const dayNum = dateObj.getDate();
      const val = student.attendance[date];
      return { date, dayName, dayNum, val };
    });
  }, [student.attendance]);

  return (
    <div className="flex flex-col gap-6 animate-fadeIn" id="student-dashboard-root">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden flex flex-col gap-1.5" id="student-welcome-banner">
        <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
          <GraduationCap className="w-48 h-48" />
        </div>
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-100 bg-white/10 px-2.5 py-1 rounded-full self-start">
          Personal Student Space
        </span>
        <h1 className="text-xl sm:text-2xl font-black tracking-tight mt-1">
          Welcome back, {student.name}!
        </h1>
        <p className="text-xs sm:text-sm text-blue-100 max-w-sm">
          Keep track of your subject revision notes, attendance stats, and chapter completeness.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="student-bento-grid">
        
        {/* --- ATTENDANCE TILE --- */}
        <motion.div 
          layout
          className={`bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-3xs overflow-hidden flex flex-col transition-all duration-300 ${
            attendanceSize === "sm" ? "p-4 h-auto md:col-span-1" :
            attendanceSize === "md" ? "p-5 h-[280px] md:col-span-1" : "p-6 h-auto md:col-span-2"
          }`}
          id="student-attendance-tile"
        >
          {/* Tile Header */}
          <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-800 pb-2.5 mb-3">
            <span className="text-xs font-black text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-4.5 h-4.5 text-indigo-500" />
              Attendance Performance
            </span>
            {/* Sizing Toggles */}
            <div className="flex items-center bg-slate-50 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-100 dark:border-slate-700">
              {(["sm", "md", "lg"] as TileSize[]).map(sz => (
                <button
                  key={sz}
                  onClick={() => setAttendanceSize(sz)}
                  className={`px-2 py-0.5 text-[9px] font-black uppercase rounded-md transition-all cursor-pointer ${
                    attendanceSize === sz 
                      ? "bg-indigo-600 text-white shadow-xs" 
                      : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Tile Body - Conditional on Sizing */}
          {attendanceSize === "sm" ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-black text-slate-800 dark:text-white">
                  {attendanceStats.rate}%
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">
                  Overall Ratio ({attendanceStats.presents}/{attendanceStats.total} marked)
                </span>
              </div>
              <div className="w-1.5 h-8 bg-emerald-500 rounded-full" />
            </div>
          ) : (
            <div className="flex flex-col gap-4 justify-between h-full">
              <div className="flex items-center gap-5">
                <div className="relative flex items-center justify-center">
                  {/* Circular visual percentage indicator */}
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" className="stroke-slate-100 dark:stroke-slate-800 fill-none" strokeWidth="5" />
                    <circle 
                      cx="32" 
                      cy="32" 
                      r="28" 
                      className="stroke-indigo-600 fill-none" 
                      strokeWidth="5" 
                      strokeDasharray={176} 
                      strokeDashoffset={176 - (176 * attendanceStats.rate) / 100}
                      strokeLinecap="round" 
                    />
                  </svg>
                  <span className="absolute text-sm font-black text-indigo-600 dark:text-indigo-400">
                    {attendanceStats.rate}%
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    {attendanceStats.rate >= 75 ? "Excellent Attendance!" : "Requires Consistency"}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                    {attendanceStats.presents} present out of {attendanceStats.total} marked classes
                  </span>
                </div>
              </div>

              {/* Attendance micro calendar row */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider">
                  Recent 7 Days Logs
                </span>
                <div className="grid grid-cols-7 gap-1.5">
                  {recentAttendance.map(day => (
                    <div 
                      key={day.date}
                      className="flex flex-col items-center p-1.5 rounded-lg border border-slate-50 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50 text-center"
                    >
                      <span className="text-[9px] font-bold text-slate-400 uppercase">{day.dayName}</span>
                      <span className="text-xs font-black text-slate-700 dark:text-slate-300 my-0.5">{day.dayNum}</span>
                      {day.val === true ? (
                        <span className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[8px] text-white font-extrabold">P</span>
                      ) : day.val === false ? (
                        <span className="w-4 h-4 rounded-full bg-rose-500 flex items-center justify-center text-[8px] text-white font-extrabold">A</span>
                      ) : day.val === "na" ? (
                        <span className="w-4 h-4 rounded-full bg-slate-400 flex items-center justify-center text-[8px] text-white font-extrabold">-</span>
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-[8px] text-slate-300">?</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Extra log text on Large size */}
              {attendanceSize === "lg" && (
                <div className="text-[11px] text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-800/80 pt-2">
                  Not applicable (N/A) marked days do not decrease or affect your performance percentage ratio negatively, acting purely as administrative schedule exceptions.
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* --- SUBJECT PROGRESS TILES --- */}
        {subjectProgress.map(sub => {
          const size = subjectSizes[sub.name] || "md";

          return (
            <motion.div
              layout
              key={sub.name}
              className={`bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-3xs overflow-hidden flex flex-col transition-all duration-300 ${
                size === "sm" ? "p-4 h-auto md:col-span-1" :
                size === "md" ? "p-5 h-[280px] md:col-span-1" : "p-6 h-auto md:col-span-2"
              }`}
            >
              {/* Tile Header */}
              <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-800 pb-2.5 mb-3">
                <span className="text-xs font-black text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4.5 h-4.5 text-blue-500" />
                  {sub.name} Progress
                </span>
                {/* Sizing Toggles */}
                <div className="flex items-center bg-slate-50 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-100 dark:border-slate-700">
                  {(["sm", "md", "lg"] as TileSize[]).map(sz => (
                    <button
                      key={sz}
                      onClick={() => handleSetSubjectSize(sub.name, sz)}
                      className={`px-2 py-0.5 text-[9px] font-black uppercase rounded-md transition-all cursor-pointer ${
                        size === sz 
                          ? "bg-blue-600 text-white shadow-xs" 
                          : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tile Body - Conditional on Sizing */}
              {size === "sm" ? (
                <div className="flex flex-col gap-2 cursor-pointer group" onClick={() => onSelectSubject(sub.name)}>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-slate-800 dark:text-white">
                      {sub.rate}%
                    </span>
                    <span className="text-[10px] text-blue-500 font-extrabold uppercase flex items-center gap-0.5 group-hover:translate-x-1 transition-all">
                      View Notes <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                  {/* Compact Progress Bar */}
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${sub.rate}%` }} />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4 justify-between h-full">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-baseline justify-between">
                      <span className="text-3xl font-black text-slate-800 dark:text-white">
                        {sub.rate}%
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {sub.completed} / {sub.total} Chapters Done
                      </span>
                    </div>

                    {/* Styled Progress Bar */}
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${sub.rate}%` }} />
                    </div>
                  </div>

                  {/* Chapters List (Show 3 inside Medium, All inside Large) */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider">
                      Revision Syllabus Coverage
                    </span>
                    <div className="flex flex-col gap-1.5 max-h-[120px] overflow-y-auto pr-1">
                      {sub.notes.length === 0 ? (
                        <div className="text-xs text-slate-400 italic">No revision notes uploaded yet.</div>
                      ) : (
                        sub.notes.slice(0, size === "lg" ? undefined : 3).map(ch => (
                          <div 
                            key={ch.id} 
                            className="flex items-center justify-between p-2 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/80 rounded-xl text-xs"
                          >
                            <span className="font-bold text-slate-700 dark:text-slate-300 truncate max-w-[180px] sm:max-w-xs">
                              Ch {ch.chapterNo}: {ch.chapterName}
                            </span>
                            {ch.isCompleted ? (
                              <span className="text-[9px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                                <CheckCircle2 className="w-3 h-3" />
                                Done
                              </span>
                            ) : (
                              <span className="text-[9px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                                <Clock className="w-3 h-3" />
                                Pending
                              </span>
                            )}
                          </div>
                        ))
                      )}
                      {size === "md" && sub.notes.length > 3 && (
                        <span className="text-[9px] text-slate-400 text-center font-bold italic mt-0.5">
                          + {sub.notes.length - 3} more chapters (make card Large to view all)
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectSubject(sub.name)}
                    className="w-full mt-1.5 py-2 px-3 bg-slate-50 hover:bg-blue-50 dark:bg-slate-850 dark:hover:bg-slate-800 border border-slate-150 dark:border-slate-700 text-blue-600 dark:text-blue-400 text-xs font-black rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>View All Subject Notes & Chapter PDFs</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
