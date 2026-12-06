
import { Bell, Search, UserRound } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <h3>Dashboard</h3>
        <p>Welcome to NSS Document Portal</p>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search documents..."
          />
        </div>

        <button className="notification-btn" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="profile-avatar">
            <UserRound size={19} />
          </div>
          <div className="profile-info">
            <strong>Admin</strong>
            <span>NSS Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
