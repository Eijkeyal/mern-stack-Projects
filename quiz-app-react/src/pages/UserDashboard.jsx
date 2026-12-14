// pages/UserDashboard.jsx — player lobby: browse READY/LIVE quizzes, join one
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as api from "../api";
import { useAuth } from "../context/AuthContext";

export default function UserDashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.listQuizzes()
      .then((all) => setQuizzes(all.filter((q) => q.status !== "DRAFT")))
      .finally(() => setLoading(false));
  }, []);

  async function onJoin(quizId) {
    await api.joinQuiz(quizId);
    navigate(`/play/${quizId}`);
  }

  return (
    <div className="page">
      <div className="eyebrow">Player lobby</div>
      <h1>Available quizzes</h1>
      {loading ? <p className="dim">Loading…</p> : (
        <div className="card-grid">
          {quizzes.length ? quizzes.map((q) => (
            <div className="quiz-card" key={q.id}>
              <div className="quiz-card-top">
                <h3>{q.title}</h3>
                <span className={`badge badge-${q.status.toLowerCase()}`}>{q.status}</span>
              </div>
              <p className="dim">{q.questions.length} questions · {q.participants.length} joined</p>
              <button className="btn btn-primary" onClick={() => onJoin(q.id)}>
                {q.participants.includes(user.username) ? "Enter quiz →" : "Join quiz →"}
              </button>
            </div>
          )) : <p className="empty">No quizzes are open yet. Check back soon.</p>}
        </div>
      )}
    </div>
  );
}
