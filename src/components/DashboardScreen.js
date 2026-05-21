import { useState, useEffect } from "react";
import Carousel from "./Carousel";
import QuinielaCard from "./QuinielaCard";

function buildDraftPicksFromQuinielas(quinielas = []) {
  const drafts = {};
  quinielas.forEach((quiniela) => {
    drafts[quiniela.id] = { ...quiniela.picks };
  });
  return drafts;
}

export default function DashboardScreen({
  user,
  activeTab,
  onTabChange,
  onLogout,
  onOpenEditProfile,
  onCopyInviteLink,
  onSendInviteEmail,
  onAddFriend,
  onChallengeFriend,
  onCreateGroup,
  onKickMember,
  onCalculatePoints,
  onSendSupportMessage,
  onSubmitQuiniela
}) {
  // Local state for forms and search
  const [friendSearch, setFriendSearch] = useState("");
  const [addFriendName, setAddFriendName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  
  // Group creation form
  const [groupName, setGroupName] = useState("");
  const [groupTournament, setGroupTournament] = useState("laliga");
  const [groupScoring, setGroupScoring] = useState("standard");

  // Admin scores form
  const [scoreTeam1M1, setScoreTeam1M1] = useState("2");
  const [scoreTeam2M1, setScoreTeam2M1] = useState("1");
  const [scoreTeam1M2, setScoreTeam1M2] = useState("0");
  const [scoreTeam2M2, setScoreTeam2M2] = useState("0");

  // Support form
  const [supportSubject, setSupportSubject] = useState("");
  const [supportMessage, setSupportMessage] = useState("");

  // FAQs open states
  const [activeFaqIndex, setActiveFaqIndex] = useState(0); // Default first active

  const [quinielaDrafts, setQuinielaDrafts] = useState(() =>
    buildDraftPicksFromQuinielas(user.quinielas)
  );

  useEffect(() => {
    setQuinielaDrafts(buildDraftPicksFromQuinielas(user.quinielas));
  }, [user.quinielas]);

  const handleCopyLink = () => {
    onCopyInviteLink();
  };

  const handleInviteEmailSubmit = (e) => {
    e.preventDefault();
    if (!inviteEmail) return;
    onSendInviteEmail(inviteEmail);
    setInviteEmail("");
  };

  const handleAddFriendSubmit = (e) => {
    e.preventDefault();
    if (!addFriendName.trim()) return;
    onAddFriend(addFriendName.trim());
    setAddFriendName("");
  };

  const handleCreateGroupSubmit = (e) => {
    e.preventDefault();
    if (!groupName.trim()) return;
    onCreateGroup(groupName.trim(), groupTournament, groupScoring);
    setGroupName("");
  };

  const handleCalculatePointsSubmit = (e) => {
    e.preventDefault();
    onCalculatePoints({
      m1Score1: parseInt(scoreTeam1M1) || 0,
      m1Score2: parseInt(scoreTeam2M1) || 0,
      m2Score1: parseInt(scoreTeam1M2) || 0,
      m2Score2: parseInt(scoreTeam2M2) || 0,
    });
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!supportSubject.trim() || !supportMessage.trim()) return;
    onSendSupportMessage(supportSubject.trim(), supportMessage.trim());
    setSupportSubject("");
    setSupportMessage("");
  };

  const handleQuinielaPickChange = (quinielaId, matchId, side, value) => {
    setQuinielaDrafts((prev) => ({
      ...prev,
      [quinielaId]: {
        ...prev[quinielaId],
        [matchId]: {
          ...prev[quinielaId]?.[matchId],
          [side]: value
        }
      }
    }));
  };

  const handleQuinielaCardSubmit = (quinielaId) => {
    onSubmitQuiniela(quinielaId, quinielaDrafts[quinielaId] || {});
  };

  const pendingQuinielasCount = (user.quinielas || []).filter((q) => !q.submitted).length;

  // Pre-calculate user points sum
  const totalPoints = Object.values(user.points).reduce((sum, val) => sum + val, 0);

  // Compute filtered competitor list for Leaderboard
  const competitors = [
    { name: user.name + " (Tú)", avatar: user.avatar, points: totalPoints, isUser: true },
    ...user.friends.map(f => ({ name: f.name, avatar: f.avatar, points: f.points, isUser: false }))
  ];
  competitors.sort((a, b) => b.points - a.points);
  
  const filteredCompetitors = competitors.filter(c => 
    c.name.toLowerCase().includes(friendSearch.toLowerCase())
  );

  // Compute sorted group members list
  const sortedMembers = [...user.groupMembers].sort((a, b) => b.points - a.points);

  return (
    <div id="main-screen" className="screen-view active">
      
      {/* HEADER BAR (Wireframe 1) */}
      <header className="app-header">
        <div className="header-container">
          <div className="header-top">
            <a href="#" className="header-brand" onClick={(e) => { e.preventDefault(); onTabChange('inicio'); }}>
              <div className="logo-container" style={{ width: "40px", height: "40px", borderRadius: "10px", marginBottom: 0 }}>
                <svg className="logo-svg" style={{ width: "24px", height: "24px", strokeWidth: 3 }} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  <path d="M16 16l4.5 4.5" strokeLinecap="round" />
                </svg>
              </div>
              <span className="brand-text"><span>Quini</span>elapp</span>
            </a>
            
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <div id="profile-badge" className="user-profile-badge" onClick={onOpenEditProfile}>
                <img id="header-avatar" className="badge-avatar" src={user.avatar} alt="Avatar" />
                <span id="header-username" className="badge-name">{user.name}</span>
              </div>
              <button className="logout-btn" onClick={onLogout} title="Cerrar Sesión">
                <svg fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "22px", height: "22px" }} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>

          {/* Bottom Navigation Tabs */}
          <nav className="header-nav">
            <button
              id="nav-tab-inicio"
              className={`nav-tab ${activeTab === "inicio" ? "active" : ""}`}
              onClick={() => onTabChange("inicio")}
            >
              Inicio
            </button>
            <button
              id="nav-tab-amigos"
              className={`nav-tab ${activeTab === "amigos" ? "active" : ""}`}
              onClick={() => onTabChange("amigos")}
            >
              Amigos
            </button>
            <button
              id="nav-tab-quinielas"
              className={`nav-tab ${activeTab === "quinielas" ? "active" : ""}`}
              onClick={() => onTabChange("quinielas")}
            >
              Quinielas
              {pendingQuinielasCount > 0 && (
                <span className="nav-tab-badge">{pendingQuinielasCount}</span>
              )}
            </button>
            <button
              id="nav-tab-crear-grupo"
              className={`nav-tab ${activeTab === "crear-grupo" ? "active" : ""}`}
              onClick={() => onTabChange("crear-grupo")}
            >
              Crear Grupo
            </button>
            <button
              id="nav-tab-admin-grupo"
              className={`nav-tab ${activeTab === "admin-grupo" ? "active" : ""}`}
              onClick={() => onTabChange("admin-grupo")}
            >
              Admin Grupo
            </button>
            <button
              id="nav-tab-support"
              className={`nav-tab ${activeTab === "support" ? "active" : ""}`}
              onClick={() => onTabChange("support")}
            >
              Support
            </button>
          </nav>
        </div>
      </header>

      {/* MAIN APP VIEWS CONTAINER */}
      <main className="main-content">

        {/* ============================================ */}
        {/* TAB VIEW: INICIO                             */}
        {/* ============================================ */}
        {activeTab === "inicio" && (
          <section id="tab-inicio" className="tab-view active">
            <div className="inicio-layout">
              
              {/* NEWS CAROUSEL */}
              <Carousel onTabChange={onTabChange} />

              {/* DASHBOARD GRID */}
              <div className="dashboard-grid">
                
                {/* Card 1: Mis puntos */}
                <div className="dash-card" id="card-mis-puntos">
                  <div className="card-title-bar">
                    <h3>
                      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                      Mis Puntos
                    </h3>
                    <button className="card-action-btn" onClick={() => onTabChange("quinielas")}>Pronosticar</button>
                  </div>
                  <div className="card-content">
                    <div className="points-list">
                      {/* Office Group */}
                      <div className="point-item">
                        <div className="point-item-meta">
                          <span className="point-item-name">Grupo 1 - Amigos de la Oficina</span>
                          <span className="point-item-val">{user.points.office} pts</span>
                        </div>
                        <div className="points-progress-bg">
                          <div className="points-progress-bar" style={{ width: `${Math.min((user.points.office / 150) * 100, 100)}%` }}></div>
                        </div>
                      </div>

                      {/* Neighborhood Group */}
                      <div className="point-item">
                        <div className="point-item-meta">
                          <span className="point-item-name">Grupo 2 - Los del Barrio</span>
                          <span className="point-item-val">{user.points.neighborhood} pts</span>
                        </div>
                        <div className="points-progress-bg">
                          <div className="points-progress-bar" style={{ width: `${Math.min((user.points.neighborhood / 150) * 100, 100)}%` }}></div>
                        </div>
                      </div>

                      {/* Champions Group */}
                      <div className="point-item">
                        <div className="point-item-meta">
                          <span className="point-item-name">Grupo 3 - Liga de Campeones</span>
                          <span className="point-item-val">{user.points.champions} pts</span>
                        </div>
                        <div className="points-progress-bg">
                          <div className="points-progress-bar" style={{ width: `${Math.min((user.points.champions / 150) * 100, 100)}%` }}></div>
                        </div>
                      </div>

                      {/* Render any new group dynamic categories */}
                      {Object.keys(user.points).filter(k => k !== "office" && k !== "neighborhood" && k !== "champions").map((groupKey, idx) => (
                        <div key={groupKey} className="point-item">
                          <div className="point-item-meta">
                            <span className="point-item-name">Grupo {idx + 4} - Liga Personalizada</span>
                            <span className="point-item-val">{user.points[groupKey]} pts</span>
                          </div>
                          <div className="points-progress-bg">
                            <div className="points-progress-bar" style={{ width: `${Math.min((user.points[groupKey] / 150) * 100, 100)}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card 2: Perfil */}
                <div className="dash-card" id="card-perfil">
                  <div className="card-title-bar">
                    <h3>
                      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      Perfil
                    </h3>
                    <button className="card-action-btn" onClick={onOpenEditProfile}>Editar</button>
                  </div>
                  <div className="card-content">
                    <div className="profile-widget">
                      <div className="profile-avatar-container">
                        <div className="avatar-ring"></div>
                        <img className="profile-widget-avatar" src={user.avatar} alt="Avatar Perfil" />
                      </div>
                      <div className="profile-widget-info">
                        <div className="profile-widget-name">{user.name}</div>
                        <div className="profile-widget-rank">
                          <svg fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "14px", height: "14px" }} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                          </svg>
                          {user.level}
                        </div>
                      </div>
                    </div>
                    <div className="profile-stats-mini">
                      <div className="mini-stat-box">
                        <div className="mini-stat-val">{totalPoints}</div>
                        <div className="mini-stat-lbl">Pts Totales</div>
                      </div>
                      <div className="mini-stat-box">
                        <div className="mini-stat-val">{3 + Object.keys(user.points).filter(k => k !== "office" && k !== "neighborhood" && k !== "champions").length}</div>
                        <div className="mini-stat-lbl">Grupos</div>
                      </div>
                      <div className="mini-stat-box">
                        <div className="mini-stat-val">{user.rank}</div>
                        <div className="mini-stat-lbl">Rank Global</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 3: Invitar */}
                <div className="dash-card" id="card-invitar">
                  <div className="card-title-bar">
                    <h3>
                      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 10.742l4.636-2.318a3 3 0 11.894 1.78l-4.636 2.318a3 3 0 11-.894-1.78l4.636 2.318z" />
                      </svg>
                      Invitar
                    </h3>
                  </div>
                  <div className="card-content">
                    <div className="invite-container">
                      <p className="invite-desc">Envía el código de invitación o comparte tu enlace directo para que tus amigos se unan a tus grupos activos.</p>
                      
                      <div className="copy-link-group">
                        <input type="text" className="copy-input" value="https://quinielapp.com/join?ref=Q748F29" readOnly />
                        <button className="copy-btn" onClick={handleCopyLink}>
                          <svg fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "16px", height: "16px" }} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m-2 4h5m0 0l-3-3m3 3l-3 3" />
                          </svg>
                          <span>Copiar</span>
                        </button>
                      </div>

                      <div className="auth-divider" style={{ margin: "8px 0" }}>o envía por correo</div>

                      <form onSubmit={handleInviteEmailSubmit} className="invite-quick-form">
                        <input
                          type="email"
                          className="invite-email-input"
                          placeholder="amigo@correo.com"
                          value={inviteEmail}
                          onChange={(e) => setInviteEmail(e.target.value)}
                          required
                        />
                        <button type="submit" className="invite-send-btn">Enviar</button>
                      </form>
                    </div>
                  </div>
                </div>

                {/* Card 4: Amigos */}
                <div className="dash-card" id="card-amigos">
                  <div className="card-title-bar">
                    <h3>
                      <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      Amigos
                    </h3>
                    <button className="card-action-btn" onClick={() => onTabChange("amigos")}>Ver todos</button>
                  </div>
                  <div className="card-content">
                    <div className="friends-widget-list">
                      {user.friends.length === 0 ? (
                        <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "20px 0", fontSize: "0.9rem" }}>
                          No has agregado amigos aún.
                        </div>
                      ) : (
                        user.friends.map((friend, idx) => (
                          <div key={idx} className="friend-widget-item">
                            <div className="friend-widget-profile">
                              <img className="friend-widget-avatar" src={friend.avatar} alt={friend.name} />
                              <div>
                                <div className="friend-widget-name">{friend.name}</div>
                                <div className={`friend-widget-status ${friend.status}`}>
                                  {friend.status === "online" ? "En línea" : "Inactivo"}
                                </div>
                              </div>
                            </div>
                            <div className="friend-widget-points">{friend.points} pts</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>
        )}

        {/* ============================================ */}
        {/* TAB VIEW: AMIGOS                             */}
        {/* ============================================ */}
        {activeTab === "amigos" && (
          <section id="tab-amigos" className="tab-view active">
            <div className="amigos-view-container">
              <div>
                <div className="search-bar">
                  <svg fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "18px", height: "18px", color: "var(--text-muted)" }} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Buscar amigos o ingresar nuevo usuario..."
                    value={friendSearch}
                    onChange={(e) => setFriendSearch(e.target.value)}
                  />
                </div>

                <h2 style={{ fontFamily: "var(--font-header)", marginBottom: "20px" }}>Tabla General de Amigos</h2>
                <div className="leaderboard-list">
                  {filteredCompetitors.length === 0 ? (
                    <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: "40px 0" }}>
                      No se encontraron coincidencias.
                    </div>
                  ) : (
                    filteredCompetitors.map((competitor, idx) => (
                      <div
                        key={idx}
                        className="leaderboard-item"
                        style={competitor.isUser ? { borderColor: "var(--primary-orange)", background: "rgba(229,122,60,0.05)" } : {}}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                          <span className="leaderboard-rank">#{idx + 1}</span>
                          <img className="friend-widget-avatar" src={competitor.avatar} alt={competitor.name} />
                          <span style={{ fontWeight: competitor.isUser ? "700" : "500", color: competitor.isUser ? "var(--primary-orange)" : "var(--text-primary)" }}>
                            {competitor.name}
                          </span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                          <span className="friend-widget-points" style={{ fontSize: "1.1rem" }}>{competitor.points} pts</span>
                          {!competitor.isUser && (
                            <button
                              className="invite-send-btn"
                              style={{ padding: "6px 12px", fontSize: "0.75rem" }}
                              onClick={() => onChallengeFriend(competitor.name)}
                            >
                              Desafiar
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div>
                <div className="dash-card">
                  <div className="card-title-bar">
                    <h3>Añadir Amigo</h3>
                  </div>
                  <div className="card-content" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <p className="invite-desc">Ingresa el nombre de usuario o correo de tu amigo para enviarle una solicitud de vinculación directa.</p>
                    <form onSubmit={handleAddFriendSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div className="form-group">
                        <input
                          type="text"
                          className="invite-email-input"
                          placeholder="Usuario o Correo"
                          style={{ width: "100%" }}
                          value={addFriendName}
                          onChange={(e) => setAddFriendName(e.target.value)}
                          required
                        />
                      </div>
                      <button type="submit" className="auth-submit-btn">Enviar Solicitud</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================ */}
        {/* TAB VIEW: QUINIELAS                          */}
        {/* ============================================ */}
        {activeTab === "quinielas" && (
          <section id="tab-quinielas" className="tab-view active">
            <div className="quinielas-view">
              <h2 className="quinielas-view-title">Mis Quinielas</h2>
              <p className="quinielas-view-desc">
                Completa tus pronósticos para cada grupo antes de que cierre la jornada.
                {pendingQuinielasCount > 0 && (
                  <span className="quinielas-pending-hint">
                    {" "}
                    Tienes {pendingQuinielasCount} quiniela{pendingQuinielasCount > 1 ? "s" : ""} pendiente
                    {pendingQuinielasCount > 1 ? "s" : ""} de enviar.
                  </span>
                )}
              </p>

              {(user.quinielas || []).length === 0 ? (
                <div className="dash-card" style={{ textAlign: "center", padding: "40px 24px" }}>
                  <p className="invite-desc" style={{ margin: 0 }}>
                    No tienes quinielas activas. Crea o únete a un grupo para empezar a pronosticar.
                  </p>
                  <button
                    type="button"
                    className="auth-submit-btn"
                    style={{ marginTop: "20px", width: "auto", padding: "12px 28px" }}
                    onClick={() => onTabChange("crear-grupo")}
                  >
                    Crear Grupo
                  </button>
                </div>
              ) : (
                <div className="quinielas-grid">
                  {user.quinielas.map((quiniela) => (
                    <QuinielaCard
                      key={quiniela.id}
                      quiniela={quiniela}
                      draftPicks={quinielaDrafts[quiniela.id] || {}}
                      onPickChange={handleQuinielaPickChange}
                      onSubmit={handleQuinielaCardSubmit}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ============================================ */}
        {/* TAB VIEW: CREAR GRUPO                        */}
        {/* ============================================ */}
        {activeTab === "crear-grupo" && (
          <section id="tab-crear-grupo" className="tab-view active">
            <div className="group-creator-form">
              <h2 style={{ fontFamily: "var(--font-header)", fontSize: "1.8rem", marginBottom: "8px" }}>Crea tu Grupo de Quiniela</h2>
              <p style={{ color: "var(--text-secondary)", marginBottom: "24px", fontSize: "0.95rem" }}>Establece las reglas y compite con tu propia comunidad en una liga exclusiva.</p>
              
              <form onSubmit={handleCreateGroupSubmit}>
                <div className="group-form-grid">
                  <div className="form-group">
                    <label htmlFor="group-name">Nombre del Grupo</label>
                    <div className="input-wrapper">
                      <input
                        type="text"
                        id="group-name"
                        placeholder="Ej. El Grupo de los Campeones"
                        required
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="group-tournament">Torneo / Liga</label>
                    <div className="input-wrapper">
                      <select
                        id="group-tournament"
                        style={{ width: "100%", padding: "14px", background: "rgba(7, 11, 25, 0.6)", border: "1.5px solid rgba(255, 255, 255, 0.08)", borderRadius: "12px", color: "var(--text-primary)", fontFamily: "var(--font-body)", outline: "none" }}
                        value={groupTournament}
                        onChange={(e) => setGroupTournament(e.target.value)}
                      >
                        <option value="LaLiga Española (2026)">LaLiga Española (2026)</option>
                        <option value="UEFA Champions League">UEFA Champions League</option>
                        <option value="Premier League Inglesa">Premier League Inglesa</option>
                        <option value="Copa Mundial">Copa Mundial</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="group-scoring">Sistema de Puntuación</label>
                    <div className="input-wrapper">
                      <select
                        id="group-scoring"
                        style={{ width: "100%", padding: "14px", background: "rgba(7, 11, 25, 0.6)", border: "1.5px solid rgba(255, 255, 255, 0.08)", borderRadius: "12px", color: "var(--text-primary)", fontFamily: "var(--font-body)", outline: "none" }}
                        value={groupScoring}
                        onChange={(e) => setGroupScoring(e.target.value)}
                      >
                        <option value="standard">Estándar (3 pts resultado exacto, 1 pt ganador)</option>
                        <option value="strict">Preciso (5 pts resultado exacto, 0 pts ganador)</option>
                        <option value="progressive">Doble Marcador (Multiplicadores para partidos clásicos)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button type="submit" className="group-creator-btn">Crear Grupo y Generar Código</button>
              </form>
            </div>
          </section>
        )}

        {/* ============================================ */}
        {/* TAB VIEW: ADMIN GRUPO                        */}
        {/* ============================================ */}
        {activeTab === "admin-grupo" && (
          <section id="tab-admin-grupo" className="tab-view active">
            <div className="admin-view-grid">
              
              {/* Left Panel: Post Results & Manage Points */}
              <div className="dash-card">
                <div className="card-title-bar">
                  <h3>Administrar Resultados (Simulador)</h3>
                </div>
                <div className="card-content">
                  <p className="invite-desc" style={{ marginBottom: "20px" }}>Como administrador, puedes registrar los marcadores oficiales de los partidos de la jornada para que el sistema calcule los puntos de los participantes.</p>
                  
                  <form onSubmit={handleCalculatePointsSubmit}>
                    <div className="admin-match-card">
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 700 }}>
                        <span>JORNADA 34</span>
                        <span>EN VIVO (MINUTO 85)</span>
                      </div>
                      <div className="match-card-teams">
                        <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>Real Madrid</div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <input
                            type="number"
                            className="team-score-input"
                            min="0"
                            value={scoreTeam1M1}
                            onChange={(e) => setScoreTeam1M1(e.target.value)}
                          />
                          <span>-</span>
                          <input
                            type="number"
                            className="team-score-input"
                            min="0"
                            value={scoreTeam2M1}
                            onChange={(e) => setScoreTeam2M1(e.target.value)}
                          />
                        </div>
                        <div style={{ fontWeight: 600, fontSize: "0.95rem", textAlign: "right" }}>Barcelona</div>
                      </div>
                    </div>

                    <div className="admin-match-card">
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 700 }}>
                        <span>JORNADA 34</span>
                        <span>POR JUGAR</span>
                      </div>
                      <div className="match-card-teams">
                        <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>Atlético Madrid</div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <input
                            type="number"
                            className="team-score-input"
                            min="0"
                            value={scoreTeam1M2}
                            onChange={(e) => setScoreTeam1M2(e.target.value)}
                          />
                          <span>-</span>
                          <input
                            type="number"
                            className="team-score-input"
                            min="0"
                            value={scoreTeam2M2}
                            onChange={(e) => setScoreTeam2M2(e.target.value)}
                          />
                        </div>
                        <div style={{ fontWeight: 600, fontSize: "0.95rem", textAlign: "right" }}>Sevilla</div>
                      </div>
                    </div>

                    <button type="submit" className="auth-submit-btn" style={{ width: "100%", marginTop: "10px" }}>
                      Guardar Marcadores y Calcular Puntos
                    </button>
                  </form>
                </div>
              </div>

              {/* Right Panel: Manage Group Members */}
              <div className="dash-card">
                <div className="card-title-bar">
                  <h3>Miembros del Grupo Activo</h3>
                </div>
                <div className="card-content">
                  <div className="friends-widget-list">
                    {sortedMembers.map((member, idx) => (
                      <div key={idx} className="friend-widget-item">
                        <div className="friend-widget-profile">
                          <img className="friend-widget-avatar" src={member.avatar} alt={member.name} />
                          <div>
                            <div className="friend-widget-name" style={member.role === "Admin" ? { color: "var(--primary-orange)", fontWeight: 700 } : {}}>
                              {member.name}
                            </div>
                            <div className="friend-widget-status" style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{member.role}</div>
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <div className="friend-widget-points">{member.points} pts</div>
                          {member.role !== "Admin" && (
                            <button
                              className="logout-btn"
                              onClick={() => onKickMember(member.name)}
                              title="Expulsar"
                              style={{ padding: "4px" }}
                            >
                              <svg fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "16px", height: "16px" }} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </section>
        )}

        {/* ============================================ */}
        {/* TAB VIEW: SUPPORT                            */}
        {/* ============================================ */}
        {activeTab === "support" && (
          <section id="tab-support" className="tab-view active">
            <h2 style={{ fontFamily: "var(--font-header)", fontSize: "1.8rem", textAlign: "center", marginBottom: "30px" }}>Centro de Ayuda y Soporte</h2>
            
            <div className="faq-accordion">
              {/* FAQ 1 */}
              <div className={`faq-item ${activeFaqIndex === 0 ? "active" : ""}`}>
                <button className="faq-trigger" onClick={() => setActiveFaqIndex(activeFaqIndex === 0 ? -1 : 0)}>
                  ¿Cómo se calculan los puntos de las quinielas?
                </button>
                <div className="faq-content">
                  <p>En el sistema estándar de Quinielapp, recibes 3 puntos si aciertas el marcador exacto del partido (por ejemplo, si pronosticas 2-1 y el partido termina 2-1). Recibes 1 punto si aciertas el ganador o empate del partido pero no el marcador exacto. Si no aciertas ninguna, obtienes 0 puntos.</p>
                </div>
              </div>

              {/* FAQ 2 */}
              <div className={`faq-item ${activeFaqIndex === 1 ? "active" : ""}`}>
                <button className="faq-trigger" onClick={() => setActiveFaqIndex(activeFaqIndex === 1 ? -1 : 1)}>
                  ¿Cómo puedo invitar amigos a mi grupo de quiniela?
                </button>
                <div className="faq-content">
                  <p>Puedes ir a la pestaña 'Inicio' y usar el módulo de 'Invitar'. Copia el enlace de referencia único y envíaselo por cualquier red social o introduce su dirección de correo en la casilla de invitación rápida para enviarle una notificación directa.</p>
                </div>
              </div>

              {/* FAQ 3 */}
              <div className={`faq-item ${activeFaqIndex === 2 ? "active" : ""}`}>
                <button className="faq-trigger" onClick={() => setActiveFaqIndex(activeFaqIndex === 2 ? -1 : 2)}>
                  ¿Es posible unirme a múltiples grupos a la vez?
                </button>
                <div className="faq-content">
                  <p>¡Sí! Puedes crear o unirte a todos los grupos de quinielas que desees. En la pestaña de 'Inicio' en el panel 'Mis Puntos' verás un desglose interactivo de tus posiciones y puntos en cada grupo de forma independiente.</p>
                </div>
              </div>

              {/* FAQ 4 */}
              <div className={`faq-item ${activeFaqIndex === 3 ? "active" : ""}`}>
                <button className="faq-trigger" onClick={() => setActiveFaqIndex(activeFaqIndex === 3 ? -1 : 3)}>
                  ¿Cómo puedo reportar un error de puntuación?
                </button>
                <div className="faq-content">
                  <p>Si consideras que un marcador se computó de forma errónea, el administrador del grupo puede editar los resultados ingresados en 'Admin Grupo'. De lo contrario, puedes contactarnos enviándonos un mensaje en el formulario de abajo.</p>
                </div>
              </div>
            </div>

            <div className="dash-card" style={{ maxWidth: "600px", margin: "30px auto 0 auto" }}>
              <div className="card-title-bar">
                <h3>Envíanos un Mensaje</h3>
              </div>
              <div className="card-content">
                <form onSubmit={handleSupportSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div className="form-group">
                    <label htmlFor="support-subject">Asunto</label>
                    <input
                      type="text"
                      id="support-subject"
                      className="invite-email-input"
                      placeholder="Ej. Duda con puntuación"
                      required
                      value={supportSubject}
                      onChange={(e) => setSupportSubject(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="support-message">Mensaje</label>
                    <textarea
                      id="support-message"
                      className="invite-email-input"
                      style={{ height: "120px", resize: "vertical", padding: "12px" }}
                      placeholder="Describe tu solicitud en detalle..."
                      required
                      value={supportMessage}
                      onChange={(e) => setSupportMessage(e.target.value)}
                    ></textarea>
                  </div>
                  <button type="submit" className="auth-submit-btn">Enviar Mensaje de Soporte</button>
                </form>
              </div>
            </div>
          </section>
        )}

      </main>

    </div>
  );
}
