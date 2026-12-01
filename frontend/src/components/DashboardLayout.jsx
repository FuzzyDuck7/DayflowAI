
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/useAuth";

import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  Wallet,
  Bot,
  Brain,
  Lightbulb,
  Sparkles,
  Menu,
  X,
  Settings,
  CircleHelp,
  LogOut,
} from "lucide-react";

const navigation = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "My Tasks", path: "/tasks", icon: CheckSquare },
  { name: "Calendar", path: "/calendar", icon: CalendarDays },
  { name: "My Expenses", path: "/expenses", icon: Wallet },
  { name: "AI Assistant", path: "/assistant", icon: Bot },
  { name: "My Memories", path: "/memories", icon: Brain },
  { name: "Insights", path: "/insights", icon: Lightbulb },
];

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const displayName =
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "DAYFLOW User";
  const avatarLetter = displayName.charAt(0).toUpperCase();

  async function handleLogout() {
    setLogoutError("");
    const { error } = await logout();

    if (error) {
      setLogoutError(error.message || "Could not log out.");
      return;
    }

    setProfileOpen(false);
    navigate("/login", { replace: true });
  }

  return (
    <div className="app-shell">

      {mobileOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={23} />
          </div>

          <div>
            <h2>DAYFLOW<span>AI</span></h2>
            <p>Your personal workspace</p>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "nav-active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <div className="promo-icon">
              <Sparkles size={19} />
            </div>

            <h3>Make life flow.</h3>

            <p>
              Organize your day, track your progress
              and focus on what matters.
            </p>
          </div>

          <button className="sidebar-footer-link">
            <Settings size={17} />
            Settings
          </button>

          <button className="sidebar-footer-link">
            <CircleHelp size={17} />
            Help & Support
          </button>

          <button className="sidebar-footer-link" onClick={handleLogout}>
            <LogOut size={17} />
            Log out
          </button>

          <div className="sidebar-version">
            DAYFLOW AI · VERSION 1.0
          </div>
        </div>

      </aside>

      <main className="main-area">

        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={23} />
          </button>

          <div className="topbar-location">
            <span className="online-dot" />
            <span>Your personal workspace</span>
          </div>

          <div className="topbar-right">
            <div className="topbar-date">
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </div>

            <div className="profile-menu">
              <button
                className="profile-avatar"
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                aria-label="Open profile menu"
                aria-expanded={profileOpen}
              >
                {avatarLetter}
              </button>

              {profileOpen && (
                <div className="profile-dropdown">
                  <strong>{displayName}</strong>
                  <span>{user?.email}</span>
                  {logoutError && <p className="profile-error">{logoutError}</p>}
                  <button type="button" onClick={handleLogout}>
                    <LogOut size={16} />
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>

      </main>
    </div>
  );
}
