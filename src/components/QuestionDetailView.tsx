import React, { useState, useRef } from "react";
import { useApp } from "../context/AppContext";
import { ArrowLeft, Send, User, MessageCircle, AlertCircle, Sparkles } from "lucide-react";

export const QuestionDetailView: React.FC = () => {
  const { 
    questions, 
    answers, 
    selectedQuestionId, 
    postAnswer, 
    navigate, 
    currentUser 
  } = useApp();

  const [answerText, setAnswerText] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Find active question
  const question = questions.find(q => q.questionId === selectedQuestionId);

  if (!question) {
    return (
      <div className="text-center py-12 space-y-4">
        <p className="text-slate-500 font-medium">Question not found or deleted.</p>
        <button
          onClick={() => navigate("questions")}
          className="text-[#fe8402] hover:underline font-bold"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  // Find answers associated with compile ID
  const questionAnswers = answers.filter(a => a.questionId === question.questionId);

  const handlePostAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanText = answerText.trim();
    if (!cleanText) {
      setErrorMsg("Answer body cannot be empty. Please enter your solution before posting.");
      return;
    }

    const error = postAnswer(question.questionId, cleanText);
    if (error) {
      setErrorMsg(error);
    } else {
      setAnswerText("");
      setSuccessMsg("Your answer was successfully posted below!");
      
      // Auto scroll to answers section
      setTimeout(() => {
        scrollRef.current?.scrollIntoView({ behavior: "smooth" });
        // Clear success message after 4s
        setTimeout(() => setSuccessMsg(null), 4000);
      }, 100);
    }
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return "Just now";
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      }) + " at " + date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch {
      return "Recently";
    }
  };

  // Extract initials from username
  const getInitials = (un: string) => {
    if (!un) return "ST";
    const clean = un.replace(/[^a-zA-Z]/g, "");
    if (clean.length >= 2) {
      return (clean[0] + clean[1]).toUpperCase();
    }
    return un.substring(0, 2).toUpperCase() || "ST";
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Navigation and welcome bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate("questions")}
          className="group flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#fe8402] hover:text-slate-905 transition cursor-pointer"
          id="btn-back-to-home"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </button>
        <span className="text-[10px] text-slate-400 font-mono tracking-wider font-bold">
          THREAD LOG: #{question.questionId}
        </span>
      </div>

      {/* Main Question Display */}
      <div className="bg-white border border-slate-200 rounded-none p-6 sm:p-8 relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#fe8402]"></div>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-2.5">
            <span className="text-[9px] font-black uppercase tracking-widest text-[#fe8402] bg-[#fe8402]/10 px-2.5 py-1">
              Active Question
            </span>
            <span className="text-[10px] text-slate-400 font-mono font-bold tracking-wider uppercase">
              Author: @{question.username}
            </span>
          </div>

          <h3 className="font-serif italic text-3xl sm:text-4xl text-slate-900 leading-tight">
            {question.title}
          </h3>

          <div className="border-t border-slate-100 pt-5 mt-5">
            <p className="text-slate-705 text-sm sm:text-base leading-relaxed whitespace-pre-line font-sans">
              {question.description}
            </p>
          </div>

          <div className="flex items-center space-x-3 pt-6 text-[10px] text-slate-400 border-t border-dashed border-slate-200 font-mono">
            <div className="flex items-center space-x-1">
              <User size={12} className="text-[#fe8402]" />
              <span className="font-sans font-bold text-slate-800">@{question.username}</span>
            </div>
            <span>•</span>
            <span>PUBLISHED: {formatDate(question.createdAt).toUpperCase()}</span>
          </div>
        </div>
      </div>

      {/* Answers header indicator */}
      <div className="border-b border-slate-200 pb-4">
        <h4 className="font-serif text-2xl italic text-slate-900 flex items-center space-x-3">
          <MessageCircle size={18} className="text-[#fe8402]" />
          <span>Responses ({questionAnswers.length})</span>
        </h4>
      </div>

      {/* Answers List */}
      <div className="space-y-4">
        {questionAnswers.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-none p-12 text-center space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">No responses posted yet</p>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              Be the first community member to review this request and help this Evangadi student find a correct, solid solution!
            </p>
          </div>
        ) : (
          <div className="space-y-px bg-slate-200 border border-slate-200 overflow-hidden">
            {questionAnswers.map((ans) => (
              <div
                key={ans.answerId}
                className="bg-white p-6 space-y-4 hover:bg-slate-50 transition duration-150 rounded-none"
                id={`answer-${ans.answerId}`}
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono tracking-wider border-b border-slate-100 pb-2.5">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-[9px] text-[#fe8402]">
                      {getInitials(ans.username)}
                    </div>
                    <span className="font-bold text-slate-800">@{ans.username}</span>
                    <span className="bg-[#fe8402]/10 text-[#fe8402] text-[8px] px-1.5 py-0.5 font-bold uppercase tracking-widest font-sans">Student</span>
                  </div>
                  <span className="font-bold uppercase">{formatDate(ans.createdAt).toUpperCase()}</span>
                </div>
                
                <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line font-sans pl-1">
                  {ans.answerText}
                </p>
              </div>
            ))}
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Answer Submission Form */}
      <div className="bg-white border border-slate-200 rounded-none p-6 sm:p-8 space-y-5 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-slate-900"></div>
        
        <div className="space-y-1">
          <span className="text-[9px] font-bold uppercase tracking-widest text-[#fe8402] block">Provide a Remedy</span>
          <h4 className="font-serif italic text-2xl text-slate-910">
            Write your solution
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed max-w-2xl font-sans pt-1">
            Write a detailed response explaining the error cause, detailing code corrections inside clean structures to actively support another student.
          </p>
        </div>

        {errorMsg && (
          <div className="p-4 bg-red-50 border-l border-red-500 text-red-700 text-xs flex items-center space-x-2.5">
            <AlertCircle size={14} className="shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-4 bg-emerald-50 border-l border-emerald-500 text-emerald-800 text-xs font-medium">
            {successMsg}
          </div>
        )}

        <form onSubmit={handlePostAnswer} className="space-y-4" id="form-post-answer">
          <div className="relative">
            <textarea
              required
              rows={5}
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder="Type your detailed answer explanation here..."
              className="w-full p-4 bg-white border border-slate-200 rounded-none text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#fe8402] resize-y transition"
            />
          </div>

          <div className="flex justify-between items-center bg-slate-50 border border-slate-100 p-3.5">
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider font-bold">
              POSTING SECURELY AS: @{currentUser?.username || "Guest"}
            </span>

            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-3 bg-slate-900 hover:bg-[#fe8402] text-white text-xs font-bold uppercase tracking-widest rounded-none transition duration-150 cursor-pointer"
              id="btn-post-answer"
            >
              <Send size={12} />
              <span>Post Your Answer</span>
            </button>
          </div>
        </form>
      </div>

    </div>
  );
};
