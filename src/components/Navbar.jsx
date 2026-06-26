import homeIcon from "../assets/house.png";
import logo from "../assets/logo.png";
import logoutIcon from "../assets/logout.png";

function Navbar({ onHome, onLogout }) {
  return (
    <div className="card navbar">
      <div className="brand-group">
        <img className="brand-logo" src={logo} alt="Noto App" />
        <span className="brand-title">ノート Nōto App</span>
      </div>
      <div className="nav-actions">
        <button
          className="nav-icon-button"
          type="button"
          title="Home"
          onClick={onHome}
        >
          <img src={homeIcon} alt="" />
        </button>
        <button
          className="nav-icon-button"
          type="button"
          title="Logout"
          onClick={onLogout}
        >
          <img src={logoutIcon} alt="" />
        </button>
      </div>
    </div>
  );
}

export default Navbar;
