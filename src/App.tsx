import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { LoginForm } from "./components/LoginForm";
import { QuestionsListView } from "./components/QuestionsListView";
import { AskQuestionView } from "./components/AskQuestionView";
import { QuestionDetailView } from "./components/QuestionDetailView";

const AppContent: React.FC = () => {
  const { currentPage } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      {/* Top Header Navigation option across all layouts */}
      <Header />

      {/* Main Body container - beautifully fluid, centered, responsive */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow">
        {currentPage === "auth" && (
          <div className="py-6 sm:py-10">
            <LoginForm />
          </div>
        )}

        {currentPage === "questions" && (
          <div className="space-y-6">
            <QuestionsListView />
          </div>
        )}

        {currentPage === "ask" && (
          <div className="space-y-6">
            <AskQuestionView />
          </div>
        )}

        {currentPage === "question-details" && (
          <div className="space-y-6">
            <QuestionDetailView />
          </div>
        )}
      </main>

      {/* Bottom branded site footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
