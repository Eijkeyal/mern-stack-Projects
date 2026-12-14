// pages/AdminDashboard.jsx — host console: list quizzes, create new ones
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as api from "../api";

export default function AdminDashboard() {
  const [quizzes, setQuizzes] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => api.listQuizzes().then(setQuizzes).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  async function onCreate(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const quiz = await api.createQuiz(title.trim());
    setTitle("");
    setQuizzes((q) => [...q, quiz]);
  }

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Host console</div>
          <h1>Your quizzes</h1>
        </div>
        <form className="inline-form" onSubmit={onCreate}>
          <input placeholder="New quiz title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          <button className="btn btn-primary" type="submit">+ Create quiz</button>
        </form>
      </div>

      {loading ? <p className="dim">Loading…</p> : (
        <div className="card-grid">
          {quizzes.length ? quizzes.map((q) => (
            <div className="quiz-card" key={q.id}>
              <div className="quiz-card-top">
                <h3>{q.title}</h3>
                <span className={`badge badge-${q.status.toLowerCase()}`}>{q.status}</span>
              </div>
              <p className="dim">{q.questions.length} questions · {q.participants.length} joined</p>
              <Link className="btn btn-secondary" to={`/admin/quiz/${q.id}`}>Manage →</Link>
            </div>
          )) : <p className="empty">No quizzes yet — create one above to get started.</p>}
        </div>
      )}
    </div>
  );
}
