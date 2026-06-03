import React from "react";
import { useApp } from "../context/AppContext";
import { HelpCircle, LogOut, Home, User } from "lucide-react";

export const Header: React.FC = () => {
  const { currentUser, logout, navigate, currentPage } = useApp();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => navigate(currentUser ? "questions" : "auth")}
          className="flex items-center space-x-3 focus:outline-none cursor-pointer group"
          id="btn-logo"
        >
          <div className="flex items-center space-x-1.5">
            <span className="text-2xl sm:text-3xl font-black tracking-tighter text-[#fe8402] hover:opacity-90 transition">
              EVANGADI<span className="text-slate-900">NETWORKS</span>
            </span>
          </div>
          <span className="hidden md:inline-block bg-[#fe8402]/10 text-[#fe8402] text-[9px] font-black uppercase tracking-widest px-2.5 py-1">
            Q&A Forum
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="flex items-center space-x-6 sm:space-x-8">
          {currentUser && (
            <button
              onClick={() => navigate("questions")}
              className={`flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest transition cursor-pointer ${
                currentPage === "questions"
                  ? "text-[#fe8402]"
                  : "text-slate-400 hover:text-slate-900"
              }`}
              id="nav-link-home"
            >
              <Home size={14} />
              <span className="hidden sm:inline">Home</span>
            </button>
          )}

          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition"
            id="nav-link-how"
          >
            <HelpCircle size={14} />
            <span>How it works</span>
          </a>

          {currentUser ? (
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 font-mono text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                <User size={11} className="text-[#fe8402]" />
                <span>@{currentUser.username}</span>
              </div>
              <button
                onClick={logout}
                className="px-5 py-2 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-[#fe8402] transition-colors cursor-pointer"
                id="btn-logout"
              >
                Logout
              </button>
            </div>
          ) : (
            currentPage === "auth" && (
              <button
                onClick={() => navigate("auth")}
                className="px-5 py-2 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-[#fe8402] transition-colors cursor-pointer"
                id="btn-nav-signin"
              >
                Sign In
              </button>
            )
          )}
        </nav>
      </div>
    </header>
  );
};
