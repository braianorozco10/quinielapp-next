export default function GoogleModal({ isOpen, onClose, onLogin }) {
  if (!isOpen) return null;

  return (
    <div id="google-modal-overlay" className="modal-overlay active">
      <div className="google-modal">
        <div className="google-logo-wrapper">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 6.31l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
        </div>
        <h2>Elegir una cuenta</h2>
        <p className="subtitle">para continuar en <strong>Quinielapp</strong></p>

        <div className="google-accounts-list">
          {/* Account 1 */}
          <div className="google-account-item" onClick={() => onLogin('Carlos Benítez', 'carlos.benitez@gmail.com')}>
            <div className="account-avatar">CB</div>
            <div className="account-details">
              <span className="account-name">Carlos Benítez</span>
              <span className="account-email">carlos.benitez@gmail.com</span>
            </div>
          </div>

          {/* Account 2 */}
          <div className="google-account-item" onClick={() => onLogin('Laura Gómez', 'laura.gomez@gmail.com')}>
            <div className="account-avatar blue">LG</div>
            <div className="account-details">
              <span className="account-name">Laura Gómez</span>
              <span className="account-email">laura.gomez@gmail.com</span>
            </div>
          </div>
        </div>

        <div className="google-modal-footer">
          Para continuar, Google compartirá tu nombre, dirección de correo electrónico, foto de perfil y preferencia de idioma con Quinielapp.
        </div>

        <button className="google-modal-close" onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}
