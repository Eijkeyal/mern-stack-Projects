// components/Leaderboard.jsx — shared scoreboard for live + final views
export default function Leaderboard({ scores, final, me }) {
  const rows = Object.entries(scores || {})
    .sort((a, b) => b[1] - a[1])
    .map(([name, score], i) => ({ rank: i + 1, name, score }));
  const winner = rows[0];

  return (
    <div className="card leaderboard">
      <div className="eyebrow">{final ? "Final leaderboard" : "Live leaderboard"}</div>
      {final && winner && (
        <div className="winner-banner">
          🏆 <strong>{winner.name}</strong> wins with {winner.score} pts
        </div>
      )}
      {rows.length ? (
        <table className="score-table">
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className={me === r.name ? "me-row" : ""}>
                <td className="rank">#{r.rank}</td>
                <td className="name">{r.name}{me === r.name ? " (you)" : ""}</td>
                <td className="score">{r.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="empty">No scores yet.</p>
      )}
    </div>
  );
}
