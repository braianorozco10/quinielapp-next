function getPickValue(picks, matchId, side) {
  const pick = picks?.[matchId];
  if (!pick) return "";
  return pick[side] ?? "";
}

export default function QuinielaCard({
  quiniela,
  draftPicks,
  onPickChange,
  onSubmit
}) {
  const isPending = !quiniela.submitted;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(quiniela.id);
  };

  return (
    <div className={`dash-card quiniela-card ${isPending ? "quiniela-card--pending" : ""}`}>
      {isPending && (
        <span className="quiniela-card-badge" aria-label="Quiniela pendiente de enviar" title="Pendiente" />
      )}

      <div className="card-title-bar">
        <h3>
          <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
            />
          </svg>
          Grupo: {quiniela.groupName}
        </h3>
        {!isPending && <span className="quiniela-status-chip">Enviada</span>}
      </div>

      <div className="card-content">
        <form onSubmit={handleSubmit} className="quiniela-form">
          {quiniela.matches.map((match) => (
            <div key={match.id} className="admin-match-card">
              <div className="quiniela-match-meta">
                <span>{match.round}</span>
                <span>{match.status}</span>
              </div>
              <div className="match-card-teams">
                <div className="quiniela-team-name">{match.homeTeam}</div>
                <div className="quiniela-score-inputs">
                  <input
                    type="number"
                    className="team-score-input"
                    min="0"
                    placeholder="0"
                    value={getPickValue(draftPicks, match.id, "home")}
                    onChange={(e) => onPickChange(quiniela.id, match.id, "home", e.target.value)}
                    disabled={!isPending}
                    required={isPending}
                  />
                  <span>-</span>
                  <input
                    type="number"
                    className="team-score-input"
                    min="0"
                    placeholder="0"
                    value={getPickValue(draftPicks, match.id, "away")}
                    onChange={(e) => onPickChange(quiniela.id, match.id, "away", e.target.value)}
                    disabled={!isPending}
                    required={isPending}
                  />
                </div>
                <div className="quiniela-team-name quiniela-team-name--away">{match.awayTeam}</div>
              </div>
            </div>
          ))}

          {isPending ? (
            <button type="submit" className="auth-submit-btn quiniela-submit-btn">
              Enviar Quiniela
            </button>
          ) : (
            <p className="quiniela-submitted-note">Tus pronósticos fueron registrados para esta jornada.</p>
          )}
        </form>
      </div>
    </div>
  );
}
