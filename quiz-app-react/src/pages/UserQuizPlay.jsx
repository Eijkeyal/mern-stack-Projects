// pages/UserQuizPlay.jsx — player's view of a joined quiz
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import * as api from "../api";
import { watchQuiz } from "../socket";
import { useAuth } from "../context/AuthContext";
import Leaderboard from "../components/Leaderboard";

export default function UserQuizPlay() {
  const { id } = useParams();
  const { user } = useAuth();
  const [quiz, setQuiz] = useState(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => { api.getQuiz(id).then(setQuiz); }, [id]);
  useEffect(() => watchQuiz(id, setQuiz), [id]);

  useEffect(() => {
    if (quiz?.status !== "LIVE") return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [quiz?.status]);

  if (!quiz) return <div className="page"><p className="dim">Loading…</p></div>;

  const q = quiz.status === "LIVE" ? quiz.questions[quiz.currentQuestionIndex] : null;
  const remaining = q ? Math.max(0, Math.ceil((quiz.questionEndsAt - now) / 1000)) : 0;
  const already = q ? quiz.answeredThisQuestion?.[user.username] : null;

  async function onAnswer(optionIndex) {
    const { quiz: updated } = await api.submitAnswer(id, optionIndex);
    setQuiz(updated);
  }

  return (
    <div className="page">
      <Link className="back" to="/play">← Lobby</Link>
      <div className="eyebrow">{quiz.status}</div>
      <h1>{quiz.title}</h1>

      {quiz.status === "READY" && (
        <div className="card">
          <p>You're in! Waiting for the host to start the quiz…</p>
          <div className="pulse-dot" />
        </div>
      )}

      {quiz.status === "LIVE" && q && (
        <div className="card live-card">
          <div className="live-head">
            <span className="eyebrow">Question {quiz.currentQuestionIndex + 1} / {quiz.questions.length}</span>
            <span className="timer">{remaining}s</span>
          </div>
          <h2>{q.text}</h2>
          <div className="options">
            {q.options.map((opt, i) => {
              const cls = already
                ? i === already.optionIndex
                  ? already.correct ? "opt-correct" : "opt-wrong"
                  : (already.correctIndex === i ? "opt-reveal" : "")
                : "";
              return (
                <button key={i} className={`opt-btn ${cls}`} disabled={!!already} onClick={() => onAnswer(i)}>
                  {String.fromCharCode(65 + i)}. {opt}
                </button>
              );
            })}
          </div>
          {already ? (
            <p className={`feedback ${already.correct ? "ok" : "no"}`}>
              {already.correct ? `Correct! +${already.earned} pts` : "Not quite — 0 pts"}
            </p>
          ) : <p className="dim">Pick an answer before time runs out.</p>}
        </div>
      )}

      {quiz.status === "COMPLETED" && <div className="card"><p>Quiz complete! Final results below.</p></div>}

      {(quiz.status === "LIVE" || quiz.status === "COMPLETED") && (
        <Leaderboard scores={quiz.scores} final={quiz.status === "COMPLETED"} me={user.username} />
      )}
    </div>
  );
}
