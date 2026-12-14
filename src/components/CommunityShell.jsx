import { Link, NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import "./CommunityShell.css";

const navigation = [
  { label: "Home", path: "/dashboard", symbol: "⌂" },
  { label: "Community", path: "/community", symbol: "◎" },
  { label: "Explore", path: "/explore", symbol: "⌕" },
  { label: "Research With Me", path: "/research-with-me", symbol: "✳" },
];

export default function CommunityShell({
  children,
  profile,
  active = "Home",
}) {
  const navigate = useNavigate();

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (!error) {
      navigate("/", { replace: true });
    }
  }

  const displayName = profile?.display_name || "Curious mind";

  return (
    <div className="community-layout">
      <aside className="community-sidebar">
        <Link to="/dashboard" className="community-brand">
          <span className="community-brand-mark">TCC✳</span>
          <span>The Curiosity Chronicles</span>
        </Link>

        <div className="sidebar-section-label">YOUR WORLD</div>

        <nav className="community-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `community-nav-link ${
                  isActive || active === item.label ? "active" : ""
                }`
              }
            >
              <span className="nav-symbol">{item.symbol}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-divider" />

        <div className="sidebar-section-label">COMING INTO VIEW</div>

        <div className="community-nav-static">
          <span className="nav-symbol">◎</span>
          <span>Communities</span>
          <span className="nav-soon">SOON</span>
        </div>

        <div className="community-nav-static">
          <span className="nav-symbol">✧</span>
          <span>AI Assistant</span>
          <span className="nav-soon">SOON</span>
        </div>

        <div className="community-nav-static">
          <span className="nav-symbol">▤</span>
          <span>Saved</span>
          <span className="nav-soon">SOON</span>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="sidebar-avatar">
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div className="sidebar-user-info">
              <strong>{displayName}</strong>
              <span>Your corner of TCC</span>
            </div>
          </div>

          <Link to="/profile" className="sidebar-profile-link">
            View profile ↗
          </Link>

          <button className="sidebar-logout" onClick={handleLogout}>
            Log out
            <span>↗</span>
          </button>
        </div>
      </aside>

      <div className="community-main">
        <header className="community-topbar">
          <div>
            <span className="topbar-kicker">THE CURIOSITY CHRONICLES</span>
            <p>Explore. Research. Belong.</p>
          </div>

          <div className="topbar-right">
            <span className="topbar-status">
              <span className="status-dot" />
              YOUR RESEARCH SPACE
            </span>
            <Link to="/profile" className="topbar-avatar">
              {displayName.charAt(0).toUpperCase()}
            </Link>
          </div>
        </header>

        <main className="community-content">{children}</main>
      </div>
    </div>
  );
} 