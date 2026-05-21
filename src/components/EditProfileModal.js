import { useState, useEffect } from "react";

export default function EditProfileModal({ isOpen, user, onClose, onSave }) {
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name);
      setAvatar(user.avatar);
    }
  }, [user, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!name.trim()) {
      alert("El nombre de usuario no puede estar vacío.");
      return;
    }
    onSave(name.trim(), avatar);
  };

  return (
    <div id="edit-profile-modal" className="modal-overlay active" style={{ background: "rgba(5,7,18,0.9)" }}>
      <div className="auth-card" style={{ maxWidth: "400px", padding: "30px" }}>
        <h3 style={{ fontFamily: "var(--font-header)", fontSize: "1.3rem", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
          <svg fill="none" stroke="currentColor" strokeWidth="2" style={{ width: "20px", height: "20px", color: "var(--primary-orange)" }} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Editar Perfil
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="form-group">
            <label htmlFor="edit-profile-name">Nombre de Usuario</label>
            <input
              type="text"
              id="edit-profile-name"
              className="invite-email-input"
              placeholder="Nombre completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="edit-profile-avatar-select">Seleccionar Avatar</label>
            <select
              id="edit-profile-avatar-select"
              className="invite-email-input"
              style={{ backgroundColor: "rgba(7, 11, 25, 0.9)" }}
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
            >
              <option value="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80">Avatar Clásico (Hombre)</option>
              <option value="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80">Avatar Moderno (Mujer)</option>
              <option value="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80">Avatar Deportivo (Deportista)</option>
            </select>
          </div>
          
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button className="invite-send-btn" style={{ flex: 1 }} onClick={onClose}>Cancelar</button>
            <button className="auth-submit-btn" style={{ flex: 1, marginTop: 0 }} onClick={handleSubmit}>Guardar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
