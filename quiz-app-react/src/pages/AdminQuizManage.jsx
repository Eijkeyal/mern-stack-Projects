// pages/AdminQuizManage.jsx — add questions, mark READY, start/host LIVE quiz
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import * as api from "../api";
import { watchQuiz } from "../socket";
import Leaderboard from "../components/Leaderboard";

const emptyQuestion = { text: "", opt0: "", opt1: "", opt2: "", opt3: "", correct: "0", points: 100, duration: 15 };

export default function AdminQuizManage() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [form, setForm] = useState(emptyQuestion);
  const [now, setNow] = useState(Date.now());

  useEffect(() => { api.getQuiz(id).then(setQuiz); }, [id]);
  useEffect(() => watchQuiz(id, setQuiz), [id]);

  // local tick just to re-render the countdown; the SERVER owns the real timer
  // and is expected to push "quiz:update" (advancing the question) at 0.
  useEffect(() => {
    if (quiz?.status !== "LIVE") return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [quiz?.status]);

  if (!quiz) return <div className="page"><p className="dim">Loading…</p></div>;

  async function onAddQuestion(e) {
    e.preventDefault();
    const updated = await api.addQuestion(id, {
      text: form.text,
      options: [form.opt0, form.opt1, form.opt2, form.opt3],
      correctIndex: Number(form.correct),
      points: Number(form.points),
      duration: Number(form.duration),
    });
    setQuiz(updated);
    setForm(emptyQuestion);
  }

  const q = quiz.status === "LIVE" ? quiz.questions[quiz.currentQuestionIndex] : null;
  const remaining = q ? Math.max(0, Math.ceil((quiz.questionEndsAt - now) / 1000)) : 0;
  const isLast = quiz.currentQuestionIndex === quiz.questions.length - 1;
  const answeredCount = Object.keys(quiz.answeredThisQuestion || {}).length;

  return (
    <div className="page">
      <Link className="back" to="/admin">← All quizzes</Link>
      <div className="page-head">
        <div><div className="eyebrow">{quiz.status}</div><h1>{quiz.title}</h1></div>
        {quiz.status === "DRAFT" && quiz.questions.length > 0 && (
          <button className="btn btn-primary" onClick={() => api.markReady(id).then(setQuiz)}>Mark quiz ready</button>
        )}
        {quiz.status === "READY" && (
          <button className="btn btn-primary" onClick={() => api.startQuiz(id).then(setQuiz)}>Start quiz</button>
        )}
      </div>

      {quiz.status === "DRAFT" && (
        <div className="split">
          <form className="card stack" onSubmit={onAddQuestion}>
            <div className="eyebrow">Add question</div>
            <label>Question text <input value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} required /></label>
            <label>Option A <input value={form.opt0} onChange={(e) => setForm({ ...form, opt0: e.target.value })} required /></label>
            <label>Option B <input value={form.opt1} onChange={(e) => setForm({ ...form, opt1: e.target.value })} required /></label>
            <label>Option C <input value={form.opt2} onChange={(e) => setForm({ ...form, opt2: e.target.value })} required /></label>
            <label>Option D <input value={form.opt3} onChange={(e) => setForm({ ...form, opt3: e.target.value })} required /></label>
            <div className="row">
              <label>Correct option
                <select value={form.correct} onChange={(e) => setForm({ ...form, correct: e.target.value })}>
                  <option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option>
                </select>
              </label>
              <label>Points <input type="number" min="10" value={form.points} onChange={(e) => setForm({ ...form, points: e.target.value })} /></label>
              <label>Seconds <input type="number" min="5" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} /></label>
            </div>
            <button className="btn btn-secondary" type="submit">+ Add question</button>
          </form>
          <div className="card">
            <div className="eyebrow">Questions ({quiz.questions.length})</div>
            {quiz.questions.length ? (
              <ol className="q-list">
                {quiz.questions.map((qq) => <li key={qq.id}>{qq.text} <span className="dim">· {qq.points}pts · {qq.duration}s</span></li>)}
              </ol>
            ) : <p className="empty">None yet.</p>}
          </div>
        </div>
      )}

      {quiz.status === "READY" && (
        <div className="card">
          <div className="eyebrow">Ready to go</div>
          <p>{quiz.questions.length} questions loaded · {quiz.participants.length} players joined so far.</p>
          <p className="dim">Players can join now from their dashboard. Start the quiz when you're ready.</p>
        </div>
      )}

      {quiz.status === "LIVE" && q && (
        <div className="card live-card">
          <div className="live-head">
            <span className="eyebrow">Question {quiz.currentQuestionIndex + 1} / {quiz.questions.length}</span>
            <span className="timer">{remaining}s</span>
          </div>
          <h2>{q.text}</h2>
          <p className="dim">{answeredCount} / {quiz.participants.length} players answered</p>
          <button className="btn btn-primary" onClick={() => api.nextQuestion(id).then(setQuiz)}>
            {isLast ? "End quiz →" : "Skip to next question →"}
          </button>
        </div>
      )}

      {(quiz.status === "LIVE" || quiz.status === "COMPLETED") && (
        <Leaderboard scores={quiz.scores} final={quiz.status === "COMPLETED"} />
      )}
    </div>
  );
}
