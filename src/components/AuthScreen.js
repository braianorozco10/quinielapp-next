import { useState } from "react";

export default function AuthScreen({ onLogin, onRegister, onGoogleAuth }) {
  const [activeTab, setActiveTab] = useState("login");
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register fields
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    onLogin(loginEmail, loginPassword);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    onRegister(registerName, registerEmail, registerPassword);
  };

  return (
    <div id="auth-screen" className="screen-view active">
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo-container">
            <svg className="logo-svg" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              <path d="M2 12h20M12 2v20M16 16l4.5 4.5" strokeLinecap="round" />
            </svg>
          </div>
          <h1><span>Quini</span>elapp</h1>
          <p>La quiniela deportiva más sofisticada</p>
        </div>

        <div className="auth-tabs">
          <button
            id="tab-btn-login"
            className={`auth-tab ${activeTab === "login" ? "active" : ""}`}
            onClick={() => setActiveTab("login")}
          >
            Ingresar
          </button>
          <button
            id="tab-btn-register"
            className={`auth-tab ${activeTab === "register" ? "active" : ""}`}
            onClick={() => setActiveTab("register")}
          >
            Registrarse
          </button>
        </div>

        {/* Login Form */}
        <form
          id="form-login"
          className={`auth-form ${activeTab === "login" ? "active" : ""}`}
          onSubmit={handleLoginSubmit}
        >
          <div className="form-group">
            <label htmlFor="login-email">Correo Electrónico</label>
            <div className="input-wrapper">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <input
                type="email"
                id="login-email"
                placeholder="nombre@correo.com"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Contraseña</label>
            <div className="input-wrapper">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
              <input
                type="password"
                id="login-password"
                placeholder="••••••••"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" id="btn-login-submit" className="auth-submit-btn">Entrar a la app</button>
        </form>

        {/* Register Form */}
        <form
          id="form-register"
          className={`auth-form ${activeTab === "register" ? "active" : ""}`}
          onSubmit={handleRegisterSubmit}
        >
          <div className="form-group">
            <label htmlFor="register-name">Nombre Completo</label>
            <div className="input-wrapper">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
              <input
                type="text"
                id="register-name"
                placeholder="Tu nombre"
                required
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-email">Correo Electrónico</label>
            <div className="input-wrapper">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <input
                type="email"
                id="register-email"
                placeholder="nombre@correo.com"
                required
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="register-password">Contraseña</label>
            <div className="input-wrapper">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
              <input
                type="password"
                id="register-password"
                placeholder="Mínimo 6 caracteres"
                required
                value={registerPassword}
                onChange={(e) => setRegisterPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" id="btn-register-submit" className="auth-submit-btn">Crear Cuenta</button>
        </form>

        <div className="auth-divider">o ingresa con</div>

        {/* Google Authentication Trigger */}
        <button id="btn-google-auth" className="google-auth-btn" onClick={onGoogleAuth}>
          <svg className="google-icon" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.513 0-6.386-2.873-6.386-6.386 0-3.513 2.873-6.386 6.386-6.386 1.624 0 3.094.613 4.223 1.624l3.123-3.123C19.26 2.378 15.932 1 12.24 1 6.032 1 1 6.032 1 12.24S6.032 23.48 12.24 23.48c5.688 0 10.87-4.047 10.87-10.87 0-.756-.072-1.503-.234-2.325H12.24z" />
          </svg>
          Google Account
        </button>
      </div>
    </div>
  );
}
