import logo from "../assets/logo.png";

function LoginPage({
  authMode,
  loginForm,
  authMessage,
  onChangeLoginForm,
  onLogin,
  onSignup,
  onSwitchAuthMode,
}) {
  return (
    <div className="login-page">
      <div className="card login-card">
        <img className="login-logo" src={logo} alt="Noto App" />
        <p className="muted">Organize notebooks and lesson notes in one place.</p>

        <div className="form-stack">
          <input
            className="input"
            type="text"
            placeholder="Username"
            value={loginForm.username}
            onChange={(e) => onChangeLoginForm("username", e.target.value)}
          />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={loginForm.password}
            onChange={(e) => onChangeLoginForm("password", e.target.value)}
          />
        </div>

        {authMessage && <p className="form-message">{authMessage}</p>}

        <div className="button-row">
          <button
            className="button"
            type="button"
            onClick={authMode === "login" ? onLogin : onSignup}
          >
            {authMode === "login" ? "Login" : "Sign Up"}
          </button>
          <button
            className="button secondary"
            type="button"
            onClick={onSwitchAuthMode}
          >
            {authMode === "login" ? "Create Account" : "Back to Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
