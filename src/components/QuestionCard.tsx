import React from "react";
import { Question } from "../types";
import { useApp } from "../context/AppContext";
import { MessageSquare, ChevronRight, User } from "lucide-react";

interface QuestionCardProps {
  question: Question;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question }) => {
  const { navigate } = useApp();

  // Helper to format date cleanly
  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      // Fallback if invalid date
      if (isNaN(date.getTime())) return "Recently";
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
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
    <div
      onClick={() => navigate("question-details", question.questionId)}
      className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white hover:bg-slate-50 transition-colors cursor-pointer group rounded-none border-b border-slate-200 last:border-b-0 gap-4"
      id={`question-card-${question.questionId}`}
    >
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 shrink-0 group-hover:border-[#fe8402] transition-colors duration-150">
          <span className="text-xs font-bold text-slate-400 group-hover:text-[#fe8402] font-mono">
            {getInitials(question.username)}
          </span>
        </div>
        <div>
          <h2 className="text-lg font-bold group-hover:text-[#fe8402] transition-colors mb-1 text-slate-900 font-sans leading-snug">
            {question.title}
          </h2>
          <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">
            Asked by <span className="text-slate-900">@{question.username}</span> • {formatDate(question.createdAt)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0 sm:self-center self-end">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-405 bg-slate-50 border border-slate-100 px-2.5 py-1">
          {question.answersCount} {question.answersCount === 1 ? "Answer" : "Answers"}
        </span>
        <div className="text-slate-300 group-hover:text-[#fe8402] transform transition-transform group-hover:translate-x-1 duration-150">
          <ChevronRight size={18} strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
};
