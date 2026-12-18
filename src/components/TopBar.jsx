import { ChevronRight, Menu, Moon, Sun, UserCog } from "lucide-react";

export default function TopBar({
  breadcrumb,
  activeRole,
  theme,
  onOpenMenu,
  onToggleRole,
  onToggleTheme,
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button type="button" className="icon-btn mobile-only" onClick={onOpenMenu} aria-label="Open menu">
          <Menu size={19} />
        </button>
        <div className="breadcrumb" aria-label="Breadcrumb">
          <span className="crumb-root">Workspace</span>
          {breadcrumb.map((part, idx) => (
            <span
              key={part}
              className={`crumb-item ${idx === breadcrumb.length - 1 ? "is-last" : ""}`}
            >
              <ChevronRight size={14} className="crumb-sep" />
              <span>{idx === breadcrumb.length - 1 ? <strong>{part}</strong> : part}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="role-chip"
          onClick={onToggleRole}
          title="Switch between Full team (5 apps) and Editor (2 apps)"
        >
          <UserCog size={15} />
          <span className="role-chip-text">
            {activeRole.id === "producer" ? "Full team (5 apps)" : "Editor (2 apps)"}
          </span>
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
