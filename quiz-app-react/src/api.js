// api.js — the ONLY file that talks HTTP to your backend.
// Every function here maps 1:1 to an endpoint your backend must implement.
// Base URL comes from .env (VITE_API_URL), defaults to localhost:4000.
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
});

// attach JWT to every request once logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ---------------------------------------------------------------------------
// AUTH
// POST /auth/register  { username, password, role: "ADMIN" | "USER" }
//   -> { token, user: { username, role } }
// POST /auth/login      { username, password }
//   -> { token, user: { username, role } }
// ---------------------------------------------------------------------------
export const register = (data) => api.post("/auth/register", data).then((r) => r.data);
export const login = (data) => api.post("/auth/login", data).then((r) => r.data);

// ---------------------------------------------------------------------------
// QUIZZES (admin + player)
// GET  /quizzes                     -> Quiz[]                (list, all roles)
// GET  /quizzes/:id                 -> Quiz                  (detail)
// POST /quizzes                     { title }                (admin) -> Quiz (status DRAFT)
// POST /quizzes/:id/questions       { text, options: string[4], correctIndex, points, duration }
//                                                             (admin) -> Quiz
// PATCH /quizzes/:id/status         { status: "READY" }       (admin) -> Quiz
// POST /quizzes/:id/start           {}                        (admin) -> Quiz (status LIVE, Q1 timer starts)
// POST /quizzes/:id/next            {}                        (admin) -> Quiz (advance Q, or COMPLETED if last)
// POST /quizzes/:id/join            {}                        (user)  -> Quiz (adds caller to participants)
// POST /quizzes/:id/answer          { optionIndex }            (user)  -> { correct, earned, quiz }
//
// Quiz shape:
// {
//   id, title, status: "DRAFT"|"READY"|"LIVE"|"COMPLETED",
//   questions: [{ id, text, options: string[4], points, duration }],  // correctIndex withheld from players until answered
//   currentQuestionIndex, questionEndsAt: <epoch ms | null>,
//   participants: string[], scores: { [username]: number },
//   answeredThisQuestion: { [username]: { optionIndex, correct, earned, correctIndex } }
// }
// POST /quizzes/:id/answer response: { correct, earned, quiz: Quiz }
// ---------------------------------------------------------------------------
export const listQuizzes = () => api.get("/quizzes").then((r) => r.data);
export const getQuiz = (id) => api.get(`/quizzes/${id}`).then((r) => r.data);
export const createQuiz = (title) => api.post("/quizzes", { title }).then((r) => r.data);
export const addQuestion = (id, question) => api.post(`/quizzes/${id}/questions`, question).then((r) => r.data);
export const markReady = (id) => api.patch(`/quizzes/${id}/status`, { status: "READY" }).then((r) => r.data);
export const startQuiz = (id) => api.post(`/quizzes/${id}/start`).then((r) => r.data);
export const nextQuestion = (id) => api.post(`/quizzes/${id}/next`).then((r) => r.data);
export const joinQuiz = (id) => api.post(`/quizzes/${id}/join`).then((r) => r.data);
export const submitAnswer = (id, optionIndex) => api.post(`/quizzes/${id}/answer`, { optionIndex }).then((r) => r.data);

export default api;
