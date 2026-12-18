import {
  Briefcase,
  FolderKanban,
  Home,
  Palette,
  PhoneCall,
  Receipt,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { ROLES, buildAttentionQueue } from "../data/studioData.js";

const APP_LINKS = [
  { key: "projects", label: "Projects", icon: FolderKanban },
  { key: "clients", label: "Clients", icon: Users },
  { key: "finance", label: "Finance", icon: Receipt },
  { key: "hiring", label: "Hiring", icon: UserPlus },
  { key: "sales", label: "Sales", icon: TrendingUp },
];

export default function Sidebar({
  activePage,
  activeRole,
  isOpen,
  onNavigate,
  onChangeRole,
  onClose,
}) {
  const queue = buildAttentionQueue();
  const visibleApps = APP_LINKS.filter((app) => activeRole.apps.includes(app.key));

  const getCount = (key) => {
    if (key === "clients") return 4;
    return queue.filter((item) => item.app === key).length;
  };

  const homeAttentionCount = queue.filter(
    (item) => activeRole.apps.includes(item.app) || item.app === "clients"
  ).length;

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? "is-open" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? "is-open" : ""}`} aria-label="Primary navigation">
        <div className="sidebar-head">
          <button type="button" className="brand-btn" onClick={() => onNavigate("home")}>
            <span className="brand-mark" aria-hidden="true">W</span>
            <span>
              Workspace
              <span className="brand-sub">Five apps, one home</span>
            </span>
          </button>
          <button type="button" className="icon-btn mobile-only" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <nav className="nav">
          <p className="nav-section">Workspace</p>
          <button
            type="button"
            className={`nav-link ${activePage === "home" ? "is-active" : ""}`}
            onClick={() => onNavigate("home")}
          >
            <span className="nav-link-left">
              <Home size={16} />
              <span>Home</span>
            </span>
            <span className="nav-badge">{homeAttentionCount}</span>
          </button>

          <button
            type="button"
            className={`nav-link ${activePage === "call-prep" ? "is-active" : ""}`}
            onClick={() => onNavigate("call-prep")}
          >
            <span className="nav-link-left">
              <PhoneCall size={16} />
              <span>Before the call</span>
            </span>
            <span className="nav-badge is-live">10m</span>
          </button>

          <p className="nav-section">
            Apps ({visibleApps.length} of 5)
          </p>
          {visibleApps.map((app) => {
            const Icon = app.icon;
            return (
              <button
                key={app.key}
                type="button"
                className={`nav-link ${activePage === app.key ? "is-active" : ""}`}
                onClick={() => onNavigate(app.key)}
              >
                <span className="nav-link-left">
                  <Icon size={16} />
                  <span>{app.label}</span>
                </span>
                <span className="nav-badge">{getCount(app.key)}</span>
              </button>
            );
          })}

          <p className="nav-section">System</p>
          <button
            type="button"
            className={`nav-link ${activePage === "design-system" ? "is-active" : ""}`}
            onClick={() => onNavigate("design-system")}
          >
            <span className="nav-link-left">
              <Palette size={16} />
              <span>Design System</span>
            </span>
          </button>
        </nav>

        <div className="role-box">
          <span className="role-box-label">
            <Briefcase size={11} style={{ verticalAlign: "-1px", marginRight: 5 }} />
            View as role
          </span>
          {ROLES.map((role) => (
            <button
              key={role.id}
              type="button"
              className={`role-option ${activeRole.id === role.id ? "is-active" : ""}`}
              onClick={() => onChangeRole(role.id)}
              aria-pressed={activeRole.id === role.id}
            >
              <span className={`avatar ${role.avatarClass}`}>{role.initials}</span>
              <span className="role-info">
                <strong>{role.name}</strong>
                <span className="role-meta">{role.title} · {role.description}</span>
              </span>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}
