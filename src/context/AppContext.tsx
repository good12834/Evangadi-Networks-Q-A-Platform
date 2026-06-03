import React, { createContext, useContext, useState, useEffect } from "react";
import { User, Question, Answer } from "../types";
import { INITIAL_USERS, INITIAL_QUESTIONS, INITIAL_ANSWERS } from "../initialData";

interface AppContextType {
  currentUser: User | null;
  users: User[];
  questions: Question[];
  answers: Answer[];
  currentPage: "auth" | "questions" | "ask" | "question-details";
  selectedQuestionId: string | null;
  authMode: "login" | "signup";
  login: (email: string, password: string) => string | null;
  signup: (
    firstName: string,
    lastName: string,
    username: string,
    email: string,
    password: string
  ) => string | null;
  logout: () => void;
  askQuestion: (title: string, description: string) => string | null;
  postAnswer: (questionId: string, text: string) => string | null;
  navigate: (
    page: "auth" | "questions" | "ask" | "question-details",
    questionId?: string | null
  ) => void;
  setAuthMode: (mode: "login" | "signup") => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load users
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem("evangadi_users");
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  // Load questions
  const [questions, setQuestions] = useState<Question[]>(() => {
    const saved = localStorage.getItem("evangadi_questions");
    return saved ? JSON.parse(saved) : INITIAL_QUESTIONS;
  });

  // Load answers
  const [answers, setAnswers] = useState<Answer[]>(() => {
    const saved = localStorage.getItem("evangadi_answers");
    return saved ? JSON.parse(saved) : INITIAL_ANSWERS;
  });

  // Keep track of current logged in user
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("evangadi_current_user");
    return saved ? JSON.parse(saved) : null;
  });

  // Navigation states
  const [currentPage, setCurrentPage] = useState<"auth" | "questions" | "ask" | "question-details">(() => {
    const savedUser = localStorage.getItem("evangadi_current_user");
    return savedUser ? "questions" : "auth";
  });
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  // Save to persistence on change
  useEffect(() => {
    localStorage.setItem("evangadi_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("evangadi_questions", JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    localStorage.setItem("evangadi_answers", JSON.stringify(answers));
  }, [answers]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("evangadi_current_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("evangadi_current_user");
    }
  }, [currentUser]);

  // Login handler
  const login = (email: string, password: string): string | null => {
    const trimmedEmail = email.trim().toLowerCase();
    const foundUser = users.find(u => u.email.toLowerCase() === trimmedEmail);

    if (!foundUser) {
      return "No account found with this email. Please sign up or verify your credentials.";
    }

    if (foundUser.password !== password) {
      return "Incorrect password. Please try again.";
    }

    setCurrentUser(foundUser);
    setCurrentPage("questions");
    return null; // success
  };

  // Signup handler
  const signup = (
    firstName: string,
    lastName: string,
    username: string,
    email: string,
    password: string
  ): string | null => {
    // Basic Sanitization
    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();
    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanFirstName || !cleanLastName || !cleanUsername || !cleanEmail || !password) {
      return "All fields are required. Please fill in all information.";
    }

    // Passwords must include at least 8 characters
    if (password.length < 8) {
      return "Password must be at least 8 characters long.";
    }

    // Constraint: Email and username must be unique
    const isEmailTaken = users.some(u => u.email.toLowerCase() === cleanEmail);
    if (isEmailTaken) {
      return "Email address is already in use by another student.";
    }

    const isUsernameTaken = users.some(u => u.username.toLowerCase() === cleanUsername.toLowerCase());
    if (isUsernameTaken) {
      return "Username is already taken. Please choose a different handle.";
    }

    const newUser: User = {
      userId: "u_" + Date.now(),
      username: cleanUsername,
      email: cleanEmail,
      firstName: cleanFirstName,
      lastName: cleanLastName,
      password: password
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    
    // Automatically log user in upon registration
    setCurrentUser(newUser);
    setCurrentPage("questions");
    return null; // success
  };

  // Logout handler
  const logout = () => {
    setCurrentUser(null);
    setSelectedQuestionId(null);
    setAuthMode("login");
    setCurrentPage("auth");
  };

  // Ask Question handler
  const askQuestion = (title: string, description: string): string | null => {
    if (!currentUser) {
      return "You must be signed in to post a question.";
    }

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle || !cleanDescription) {
      return "Both a title and description are required for your question.";
    }

    // Count words in title - limitation check
    const titleWordCount = cleanTitle.split(/\s+/).filter(Boolean).length;
    if (titleWordCount > 200) {
      return `Your question title exceeds the limit of 200 words. Currently: ${titleWordCount} words.`;
    }

    const newQuestion: Question = {
      questionId: "q_" + Date.now(),
      userId: currentUser.userId,
      username: currentUser.username,
      title: cleanTitle,
      description: cleanDescription,
      createdAt: new Date().toISOString(),
      answersCount: 0
    };

    // The home page should show the title of the user's question on top of previously added questions titles
    setQuestions([newQuestion, ...questions]);
    setCurrentPage("questions");
    return null;
  };

  // Post Answer handler
  const postAnswer = (questionId: string, text: string): string | null => {
    if (!currentUser) {
      return "You must be signed in to post an answer.";
    }

    const cleanText = text.trim();
    if (!cleanText) {
      return "Answer text cannot be blank.";
    }

    const newAnswer: Answer = {
      answerId: "a_" + Date.now(),
      questionId,
      userId: currentUser.userId,
      username: currentUser.username,
      answerText: cleanText,
      createdAt: new Date().toISOString()
    };

    // Append standard answer
    setAnswers([...answers, newAnswer]);

    // Update the question's answer count
    setQuestions(prevQuestions =>
      prevQuestions.map(q =>
        q.questionId === questionId
          ? { ...q, answersCount: q.answersCount + 1 }
          : q
      )
    );

    return null;
  };

  // Advanced simple router
  const navigate = (
    page: "auth" | "questions" | "ask" | "question-details",
    questionId: string | null = null
  ) => {
    // If user is trying to access pages without session, redirect to auth, except if we are in signup mode.
    const savedUser = localStorage.getItem("evangadi_current_user");
    if (!savedUser && !currentUser && page !== "auth") {
      setCurrentPage("auth");
      return;
    }

    setCurrentPage(page);
    if (questionId) {
      setSelectedQuestionId(questionId);
    } else if (page !== "question-details") {
      setSelectedQuestionId(null);
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        questions,
        answers,
        currentPage,
        selectedQuestionId,
        authMode,
        login,
        signup,
        logout,
        askQuestion,
        postAnswer,
        navigate,
        setAuthMode
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
