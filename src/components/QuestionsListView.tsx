import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { QuestionCard } from "./QuestionCard";
import { Search, PlusCircle, HelpCircle } from "lucide-react";

export const QuestionsListView: React.FC = () => {
  const { currentUser, questions, navigate } = useApp();
  const [searchQuery, setSearchQuery] = useState("");

  // Search logic to filter questions by title, description, or username
  const filteredQuestions = questions.filter(q => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      q.title.toLowerCase().includes(query) ||
      q.description.toLowerCase().includes(query) ||
      q.username.toLowerCase().includes(query)
    );
  });

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Questions List (8/12 grid span) */}
        <main className="lg:col-span-8 flex flex-col space-y-8">
          <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#fe8402] bg-[#fe8402]/10 px-2.5 py-1 inline-block mb-3">
                Evangadi Forums
              </span>
              <h1 className="text-5xl sm:text-6xl font-serif italic tracking-tight text-slate-900 mb-2">
                Questions
              </h1>
              <p className="text-sm text-slate-500 font-medium">
                Welcome: <span className="font-bold text-slate-800 capitalize">{currentUser?.firstName || "Student"}</span> • Active inquiries from our coding classes.
              </p>
            </div>
            
            {/* Search Input inline or compact block */}
            <div className="relative w-full sm:w-72 shrink-0">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search size={14} />
              </div>
              <input
                type="text"
                value={searchQuery}
                aria-label="Search questions"
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions..."
                className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-none text-xs text-slate-950 placeholder-slate-400 focus:outline-none focus:border-[#fe8402] transition"
                id="questions-search-bar"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Active Questions Header Banner */}
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest pb-2 border-b border-slate-100">
            <span>Student Questions feed ({filteredQuestions.length})</span>
            <span>Sorted: Newest First</span>
          </div>

          {/* Questions Grid/Stack */}
          <div className="space-y-px bg-slate-200 border-y border-slate-200 overflow-hidden">
            {filteredQuestions.length === 0 ? (
              <div className="bg-white p-12 text-center space-y-4">
                <div className="w-12 h-12 bg-slate-50 border border-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto text-lg font-mono">
                  ?
                </div>
                <div className="space-y-1">
                  <h5 className="font-semibold text-slate-800 text-sm">No matching questions found</h5>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Try modifying your search terms or verify that the keywords are spelled correctly.
                  </p>
                </div>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-bold text-[#fe8402] hover:underline"
                  >
                    Reset Filter
                  </button>
                )}
              </div>
            ) : (
              filteredQuestions.map((q) => (
                <QuestionCard key={q.questionId} question={q} />
              ))
            )}
          </div>
        </main>

        {/* Right Column: High-End Editorial Sidebar (4/12 grid span) */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 p-8 flex flex-col space-y-10">
          <div>
            <button
              onClick={() => navigate("ask")}
              className="w-full py-4 bg-[#fe8402] text-white text-xs font-bold uppercase tracking-widest hover:bg-slate-900 transition-colors shadow-lg shadow-orange-100 container duration-150 cursor-pointer text-center block rounded-none"
              id="btn-trigger-ask-question"
            >
              Ask a Question
            </button>
          </div>

          <div className="space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#fe8402] border-b border-slate-100 pb-2">
              Guidelines for asking
            </h3>
            
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="font-serif italic text-2xl text-slate-200 shrink-0 leading-none">01.</span>
                <p className="text-xs text-slate-605 leading-relaxed">
                  <span className="block font-bold text-slate-900 mb-0.5">Summarize in one line.</span>
                  Keep your question title concise and highly descriptive of the software bug.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span className="font-serif italic text-2xl text-slate-200 shrink-0 leading-none">02.</span>
                <p className="text-xs text-slate-605 leading-relaxed">
                  <span className="block font-bold text-slate-900 mb-0.5">Be descriptive.</span>
                  Provide extensive details regarding the underlying setup and tools.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span className="font-serif italic text-2xl text-slate-200 shrink-0 leading-none">03.</span>
                <p className="text-xs text-slate-605 leading-relaxed">
                  <span className="block font-bold text-slate-900 mb-0.5">Detail tried remedies.</span>
                  Explicitly explain what code modifications were attempted in your environment.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span className="font-serif italic text-2xl text-slate-200 shrink-0 leading-none">04.</span>
                <p className="text-xs text-slate-605 leading-relaxed">
                  <span className="block font-bold text-slate-900 mb-0.5">Review before submission.</span>
                  Perfect your grammar and layout options so the cohort mentors can assist fluidly.
                </p>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100 text-[10px] text-slate-400 font-mono tracking-wider">
            COHORT PORTAL • SECURE VERIFICATION
          </div>
        </aside>

      </div>
    </div>
  );
};
