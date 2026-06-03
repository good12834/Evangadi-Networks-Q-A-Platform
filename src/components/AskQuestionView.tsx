import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { ArrowLeft, Send, CheckCircle2, HelpCircle, AlertCircle } from "lucide-react";

export const AskQuestionView: React.FC = () => {
  const { askQuestion, navigate, currentUser } = useApp();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Helper to count words dynamically
  const getWordCount = (text: string) => {
    return text.trim().split(/\s+/).filter(Boolean).length;
  };

  const wordCount = getWordCount(title);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle) {
      setErrorMsg("Title is required.");
      return;
    }

    if (!cleanDescription) {
      setErrorMsg("Please provide a detailed description of your programming problem.");
      return;
    }

    // Word Count confirmation
    if (wordCount > 200) {
      setErrorMsg(`Your title is ${wordCount} words. It exceeds the student forum's strict limit of 200 words.`);
      return;
    }

    const error = askQuestion(cleanTitle, cleanDescription);
    if (error) {
      setErrorMsg(error);
    }
    // Context handles the redirection upon successful post (navigate to "questions")
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Navigation Line */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate("questions")}
          className="group flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#fe8402] hover:text-slate-900 transition cursor-pointer"
          id="btn-back-to-home"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Questions list</span>
        </button>
        <span className="text-[10px] text-slate-400 font-mono tracking-wider font-bold">
          DRAFT SECURELY LOGGED AS: @{currentUser?.username?.toUpperCase()}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COMPONENT: 2/5 - List of instructions a user must follow to write a good question */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-none p-8 space-y-6">
          <div className="space-y-2">
            <span className="text-[9px] font-bold uppercase tracking-widest text-[#fe8402] block">
              Writing Guidelines
            </span>
            <h4 className="font-serif italic text-2xl text-slate-900 leading-tight">
              Steps to Write a Good Question
            </h4>
          </div>

          <div className="h-px bg-slate-100"></div>

          <p className="text-xs text-slate-605 leading-relaxed font-sans">
            Writing a clear, concise question makes it much easier for fellow students and class instructors to understand your challenge and response within minutes.
          </p>

          <ol className="space-y-6 text-xs text-slate-600 font-sans">
            <li className="flex items-start gap-3">
              <span className="font-serif italic text-xl text-[#fe8402] shrink-0 leading-none">01.</span>
              <p>
                <strong className="text-slate-900 block font-bold mb-0.5">Summarize in one line.</strong>
                Keep your question title concise and highly descriptive of the software bug.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-serif italic text-xl text-[#fe8402] shrink-0 leading-none">02.</span>
              <p>
                <strong className="text-slate-900 block font-bold mb-0.5">Be descriptive.</strong>
                Provide extensive details regarding the underlying setup and tools.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-serif italic text-xl text-[#fe8402] shrink-0 leading-none">03.</span>
              <p>
                <strong className="text-slate-900 block font-bold mb-0.5">Detail tried remedies.</strong>
                Explicitly explain what code modifications were attempted in your environment.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-serif italic text-xl text-[#fe8402] shrink-0 leading-none">04.</span>
              <p>
                <strong className="text-slate-900 block font-bold mb-0.5">Review before submission.</strong>
                Perfect your grammar and layout options so the cohort mentors can assist fluidly.
              </p>
            </li>
          </ol>

          <div className="pt-2 text-[10px] text-slate-400 font-mono tracking-wide leading-relaxed uppercase border-t border-slate-105">
            💡 Pro-Tip: Format files clearly inside descriptions.
          </div>
        </div>

        {/* RIGHT COMPONENT: 3/5 - The Input Form box */}
        <div className="lg:col-span-8 bg-white border border-slate-200 p-6 sm:p-8 rounded-none space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="font-serif text-3xl font-normal text-slate-900 tracking-tight">
              Post a Public Question
            </h3>
            <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mt-1.5">
              Your thread title will be displayed to all registered students under our active forum dashboard.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-none text-xs flex items-center space-x-2">
              <AlertCircle size={14} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" id="form-ask-question">
            {/* Title field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="question-title-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest">
                  Question Title
                </label>
                <div className="flex items-center space-x-2 text-xs font-mono">
                  <span className={wordCount > 200 ? "text-red-500 font-bold" : "text-slate-400"}>
                    {wordCount} / 200
                  </span>
                  <span className="text-slate-300">words</span>
                </div>
              </div>
              <input
                id="question-title-input"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. TypeError: Cannot read properties of undefined (reading 'map')"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-none text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#fe8402] transition"
              />
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Provide a clean, descriptive summary containing names of technologies (e.g., React, Node, Express, CSS) and error keywords.
              </p>
            </div>

            {/* Description field */}
            <div className="space-y-2">
              <label htmlFor="question-desc-input" className="block text-xs font-bold text-slate-700 uppercase tracking-widest">
                Question Description
              </label>
              <textarea
                id="question-desc-input"
                required
                rows={10}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="List your code snippets, express what outputs you got, and mention what specific debugging steps were tried..."
                className="w-full p-4 bg-white border border-slate-200 rounded-none text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#fe8402] transition resize-y font-sans leading-relaxed"
              />
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Describe in physical detail the files, tools, and expectations you had when running into this error.
              </p>
            </div>

            {/* Submit Control */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-200">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                AUTHOR: @{currentUser?.username}
              </span>

              <button
                type="submit"
                className="flex items-center space-x-2 px-6 py-3.5 bg-slate-900 hover:bg-[#fe8402] text-white text-xs font-bold uppercase tracking-widest rounded-none transition cursor-pointer"
                id="btn-post-question"
              >
                <Send size={12} />
                <span>Publish Question</span>
              </button>
            </div>
          </form>
        </div>

      </div>

    </div>
  );
};
