import { User, Question, Answer } from "./types";

export const INITIAL_USERS: User[] = [
  {
    userId: "u1",
    username: "abebe_k",
    email: "abebe@evangadi.com",
    firstName: "Abebe",
    lastName: "Kebede",
    password: "password123"
  },
  {
    userId: "u2",
    username: "sara_t",
    email: "sara@evangadi.com",
    firstName: "Sara",
    lastName: "Tadesse",
    password: "password123"
  },
  {
    userId: "u3",
    username: "yared_m",
    email: "yared@evangadi.com",
    firstName: "Yared",
    lastName: "Molla",
    password: "password123"
  },
  {
    userId: "u4",
    username: "evangadi_instructor",
    email: "instructor@evangadi.com",
    firstName: "Instructor",
    lastName: "Evangadi",
    password: "password123"
  }
];

export const INITIAL_QUESTIONS: Question[] = [
  {
    questionId: "q1",
    userId: "u1",
    username: "abebe_k",
    title: "How to understand the key difference between map() and forEach() in JavaScript?",
    description: "I am a student at Evangadi Networks and currently learning JavaScript array methods. I understand both map() and forEach() iterate over arrays, but when should I specify one over the other? I tried returning values from forEach() but it always outputs undefined. I expected it to return a new array.",
    createdAt: "2026-06-02T14:30:00Z",
    answersCount: 2
  },
  {
    questionId: "q2",
    userId: "u2",
    username: "sara_t",
    title: "Why does my Express server return a CORS error when fetching from my React client?",
    description: "I am building a full-stack project. When I try to fetch JSON data from my backend using `fetch('http://localhost:5000/api/users')`, the browser blocks it and logs a Access-Control-Allow-Origin error. What is the standard middleware to install in Express to solve this?",
    createdAt: "2026-06-01T10:15:00Z",
    answersCount: 1
  },
  {
    questionId: "q3",
    userId: "u3",
    username: "yared_m",
    title: "What is the recommended approach to lift state up in React 18?",
    description: "I have two child components that need to share a selected item's ID. Should I write a common ancestor component with state and pass down a setter function, or is it better to use Context API right away?",
    createdAt: "2026-05-30T18:45:00Z",
    answersCount: 0
  }
];

export const INITIAL_ANSWERS: Answer[] = [
  {
    answerId: "a1",
    questionId: "q1",
    userId: "u2",
    username: "sara_t",
    answerText: "Great question, Abebe! The primary difference is that `.map()` creates and returns a completely new array populated with the results of calling your callback function. On the other hand, `.forEach()` does not return anything (it returns `undefined`) and is strictly used when you want to execute side-effects for each element (like saving to a database, console logging, or updating external variables).",
    createdAt: "2026-06-02T15:00:00Z"
  },
  {
    answerId: "a2",
    questionId: "q1",
    userId: "u4",
    username: "evangadi_instructor",
    answerText: "Spot on explanation, Sara! To add a practical reminder: never return a value inside a `.forEach()`. If you ever need to transform elements in an array into a new shape, always reach for `.map()`. It is much cleaner and fits the functional programming paradigm perfectly.",
    createdAt: "2026-06-02T16:20:00Z"
  },
  {
    answerId: "a3",
    questionId: "q2",
    userId: "u4",
    username: "evangadi_instructor",
    answerText: "You can solve this by installing the standard `cors` package in your Node app (`npm install cors`). After installing, import it and mount it as an Express middleware: `app.use(cors())`. If you only want to allow your React app specifically, you can configure it like: `app.use(cors({ origin: 'http://localhost:3000' }))`.",
    createdAt: "2026-06-01T11:00:00Z"
  }
];
