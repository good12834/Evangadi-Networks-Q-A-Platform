import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Mail, Lock, User, UserCheck, AlertCircle, Eye, EyeOff, BookOpen, ArrowRight } from "lucide-react";

export const LoginForm: React.FC = () => {
  const { login, signup, authMode, setAuthMode } = useApp();

  // Common Form States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");

  // UI Utilities
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Clear state when switching modes
  const handleModeChange = (mode: "login" | "signup") => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setEmail("");
    setPassword("");
    setFirstName("");
    setLastName("");
    setUsername("");
    setAuthMode(mode);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (authMode === "login") {
      if (!email.trim() || !password) {
        setErrorMessage("Please enter both your email address and password.");
        return;
      }
      
      const error = login(email, password);
      if (error) {
        setErrorMessage(error);
      } else {
        setSuccessMessage("Logged in successfully! Redirecting...");
      }

    } else {
      // Signup Mode validation
      if (!firstName.trim()) {
        setErrorMessage("First Name is a required field.");
        return;
      }
      if (!lastName.trim()) {
        setErrorMessage("Last Name is a required field.");
        return;
      }
      if (!username.trim()) {
        setErrorMessage("Username is a required field.");
        return;
      }
      if (!email.trim()) {
        setErrorMessage("Email is a required field.");
        return;
      }
      if (!password) {
        setErrorMessage("Password is a required field.");
        return;
      }

      // Password length validation (strict requirement: at least 8 characters)
      if (password.length < 8) {
        setErrorMessage("Passwords must include at least 8 characters. Please provide a stronger password.");
        return;
      }

      const error = signup(firstName, lastName, username, email, password);
      if (error) {
        setErrorMessage(error);
      } else {
        setSuccessMessage("Your account was successfully created! Redirecting to student forum...");
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      
      {/* LEFT: Evangadi Network Information panel */}
      <div className="lg:col-span-5 space-y-8 pr-0 lg:pr-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#fe8402] bg-[#fe8402]/10 px-3 py-1.5 inline-block mb-4">
            Mentorship & Coding Forum
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl italic tracking-tight text-slate-900 leading-tight">
            About Evangadi Networks
          </h2>
          <div className="h-0.5 w-16 bg-[#fe8402] mt-4"></div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed font-sans">
          Evangadi Networks is a specialized technological portal and software bootcamp designed to take students from absolute zero coding experience to full-stack engineering proficiency.
        </p>

        <div className="space-y-6">
          <div className="flex gap-4">
            <span className="font-serif italic text-2xl text-slate-300">01.</span>
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Student Collaboration Hub</h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1">
                Connect and collaborate with fellow students across cohort sections. Ask homework and lab questions in real-time.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <span className="font-serif italic text-2xl text-slate-300">02.</span>
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Expert Feedback</h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1">
                Receive descriptive breakdowns and code corrections directly from your cohort mentors and technical instructors.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 flex items-center space-x-3">
          <button 
            onClick={() => handleModeChange(authMode === "login" ? "signup" : "login")}
            className="text-xs font-bold uppercase tracking-widest text-[#fe8402] hover:text-orange-600 transition flex items-center space-x-2 focus:outline-none cursor-pointer"
          >
            <span>{authMode === "login" ? "Register a free account now" : "Go back to sign in"}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* RIGHT: Login & Sign up Forms */}
      <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-none border border-slate-200 relative overflow-hidden">
        
        {/* Crisp highlight line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#fe8402]"></div>

        <div className="text-center mb-8">
          <h3 className="font-serif text-3xl font-normal text-slate-900 tracking-tight">
            {authMode === "login" ? "Login to your account" : "Create a student account"}
          </h3>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-2">
            {authMode === "login" ? (
              <>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => handleModeChange("signup")}
                  className="font-bold text-[#fe8402] hover:underline cursor-pointer"
                  id="link-go-to-signup"
                >
                  Create a new account
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => handleModeChange("login")}
                  className="font-bold text-[#fe8402] hover:underline cursor-pointer"
                  id="link-go-to-login"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>

        {/* Error / Success Notifications */}
        {errorMessage && (
          <div className="mb-6 p-4 bg-red-50 border-l border-red-500 text-red-700 text-xs flex items-start space-x-2.5">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider text-[10px]">Verification Error</p>
              <p className="mt-0.5 leading-relaxed">{errorMessage}</p>
            </div>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-4 bg-emerald-50 border-l border-emerald-500 text-emerald-800 text-xs flex items-start space-x-2.5">
            <UserCheck size={16} className="shrink-0 mt-0.5 text-emerald-600" />
            <div>
              <p className="font-bold uppercase tracking-wider text-[10px]">Success</p>
              <p className="mt-0.5 leading-relaxed">{successMessage}</p>
            </div>
          </div>
        )}

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-5" id="auth-form">
          {authMode === "signup" && (
            <>
              {/* First & Last Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="fn-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="fn-input"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Abebe"
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-none text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#fe8402] transition"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="ln-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="ln-input"
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="e.g. Kebede"
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-none text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#fe8402] transition"
                    />
                  </div>
                </div>
              </div>

              {/* Username Field */}
              <div className="space-y-2">
                <label htmlFor="un-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest">
                  Username <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User size={15} />
                  </div>
                  <input
                    id="un-input"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. abebe_coder12"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-none text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#fe8402] transition"
                  />
                </div>
              </div>
            </>
          )}

          {/* Email Address Field */}
          <div className="space-y-2">
            <label htmlFor="email-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail size={15} />
              </div>
              <input
                id="email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. student@evangadi.com"
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-none text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#fe8402] transition"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="pw-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest">
                Password <span className="text-red-500">*</span>
              </label>
              {authMode === "signup" && (
                <span className="text-[10px] text-slate-400 font-mono">Min. 8 characters</span>
              )}
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock size={15} />
              </div>
              <input
                id="pw-input"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-none text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#fe8402] transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-650 focus:outline-none cursor-pointer"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 bg-slate-900 hover:bg-[#fe8402] text-white text-xs font-bold uppercase tracking-widest rounded-none transition duration-150 cursor-pointer"
            id="btn-auth-submit"
          >
            {authMode === "login" ? "Sign In" : "Agree and Join"}
          </button>
        </form>

        {/* Additional disclaimer for new users */}
        {authMode === "signup" && (
          <p className="text-[10px] text-slate-400 text-center mt-5 leading-normal uppercase tracking-wider font-medium">
            By joining, you agree to our terms of conduct on the Evangadi networks forum.
          </p>
        )}
      </div>

    </div>
  );
};
