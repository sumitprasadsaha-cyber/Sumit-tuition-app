import React, { useState } from "react";
import { GraduationCap, Smartphone, ShieldAlert, KeyRound, ArrowRight, UserCheck } from "lucide-react";
import { Student } from "../types";

interface LoginProps {
  students: Student[];
  onLogin: (role: "admin" | "student", studentId: string | null) => void;
}

export default function Login({ students, onLogin }: LoginProps) {
  const [phone, setPhone] = useState("+91 ");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const cleanNumber = (num: string) => {
    return num.replace(/\D/g, "");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const enteredClean = cleanNumber(phone);
    let targetDigits = enteredClean;
    if (enteredClean.startsWith("91") && enteredClean.length === 12) {
      targetDigits = enteredClean.substring(2);
    }

    if (!phone.trim().startsWith("+91") || targetDigits.length !== 10) {
      setError("Invalid format. Number must start with +91 followed by 10 digits.");
      return;
    }

    // Check if it's admin
    if (targetDigits === "9609598095" || targetDigits === "7866856370") {
      if (!showPassword) {
        setShowPassword(true);
        return;
      }
      // Verify password
      if (password === "utyac48@jjE") {
        setSuccess(true);
        setTimeout(() => {
          onLogin("admin", null);
        }, 800);
      } else {
        setError("Invalid password. Access Denied.");
      }
      return;
    }

    // Normal student login
    const matchedStudent = students.find((s) => {
      const cleanStudentPhone = cleanNumber(s.phone);
      const cleanParentPhone = cleanNumber(s.parentPhone);
      return cleanStudentPhone.endsWith(targetDigits) || cleanParentPhone.endsWith(targetDigits);
    });

    if (matchedStudent) {
      setSuccess(true);
      setTimeout(() => {
        onLogin("student", matchedStudent.id);
      }, 800);
    } else {
      setError("No student record found with this registered mobile number.");
    }
  };

  return (
    <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 flex flex-col gap-6 animate-fadeIn" id="login-container">
      {/* Brand Header */}
      <div className="flex flex-col items-center text-center gap-1.5" id="brand-header">
        <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-2xl shadow-md">
          <GraduationCap className="w-8 h-8" />
        </div>
        <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 uppercase mt-2">
          Ingenious Study Circle
        </h1>
        <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
          Tuition Ledger & Syllabus Progress Tracker
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 animate-fadeIn" id="login-form">
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5 text-blue-500" />
            Registered Mobile Number
          </label>
          <input
            type="tel"
            placeholder="e.g. +91 98765 43210"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setError("");
              if (showPassword) {
                setShowPassword(false);
                setPassword("");
              }
            }}
            className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-slate-800 dark:text-slate-100 text-sm font-semibold transition-all focus:outline-hidden focus:ring-2 focus:ring-blue-500/10 ${
              error
                ? "border-rose-500 bg-rose-50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200"
                : "border-slate-250 dark:border-slate-800"
            }`}
            required
            disabled={success}
          />
        </div>

        {showPassword && (
          <div className="flex flex-col gap-1.5 animate-fadeIn" id="password-field-container">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-blue-500" />
              Enter Admin Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-slate-800 dark:text-slate-100 text-sm font-semibold transition-all focus:outline-hidden focus:ring-2 focus:ring-blue-500/10 ${
                error ? "border-rose-500" : "border-slate-250 dark:border-slate-800"
              }`}
              required
              disabled={success}
            />
          </div>
        )}

        {error && (
          <span className="text-[11px] text-rose-500 font-extrabold flex items-center gap-1 animate-fadeIn">
            <ShieldAlert className="w-3.5 h-3.5" />
            {error}
          </span>
        )}

        {success && (
          <span className="text-[11px] text-emerald-500 font-extrabold flex items-center gap-1 animate-fadeIn">
            <UserCheck className="w-3.5 h-3.5" />
            Access Authorized! Logging in...
          </span>
        )}

        <button
          type="submit"
          disabled={success}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold rounded-xl flex items-center justify-center gap-2 shadow-md shadow-blue-500/10 transition-all cursor-pointer text-xs uppercase tracking-wider"
        >
          <span>Login</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        
        <span className="text-[10px] text-slate-400 font-semibold text-center leading-relaxed">
          Please enter your registered mobile number (+91) to gain immediate access to your profile.
        </span>
      </form>
    </div>
  );
}
