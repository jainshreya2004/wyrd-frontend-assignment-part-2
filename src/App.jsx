import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import TopBar from "./components/TopBar.jsx";
import HomePage from "./pages/HomePage.jsx";
import CallPrepPage from "./pages/CallPrepPage.jsx";
import DesignSystemPage from "./pages/DesignSystemPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import ClientsPage from "./pages/ClientsPage.jsx";
import FinancePage from "./pages/FinancePage.jsx";
import HiringPage from "./pages/HiringPage.jsx";
import SalesPage from "./pages/SalesPage.jsx";
import { APP_INFO, CLIENTS, ROLES } from "./data/studioData.js";

export default function App() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const [roleId, setRoleId] = useState("producer");
  const VALID_PAGES = ["home", "call-prep", "design-system", "projects", "clients", "finance", "hiring", "sales"];
  const [activePage, setActivePage] = useState(() => {
    const hash = window.location.hash.replace("#", "");
    return VALID_PAGES.includes(hash) ? hash : "home";
  });
  const [callClientId, setCallClientId] = useState("sunrise");
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimerRef = useRef(null);

  const activeRole = ROLES.find((r) => r.id === roleId) || ROLES[0];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("part2-theme", theme);
  }, [theme]);

  useEffect(() => {
    const nextHash = activePage === "home" ? "" : `#${activePage}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(
        null,
        "",
        nextHash || window.location.pathname + window.location.search
      );
    }
  }, [activePage]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  function showToast(msg) {
    setToast(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(""), 2000);
  }

  function handleNavigate(page) {
    setActivePage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleOpenCall(clientId) {
    setCallClientId(clientId);
    setActivePage("call-prep");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleChangeRole(nextRoleId) {
    const nextRole = ROLES.find((r) => r.id === nextRoleId) || ROLES[0];
    setRoleId(nextRoleId);
    // If the user switches to Editor while on Finance / Hiring / Sales, return to Home.
    if (
      ["finance", "hiring", "sales"].includes(activePage) &&
      !nextRole.apps.includes(activePage)
    ) {
      setActivePage("home");
    }
    setMenuOpen(false);
    showToast(
      nextRole.id === "editor"
        ? "Switched to Editor view (2 apps)"
        : "Switched to Full team view (5 apps)"
    );
  }

  const currentClient = CLIENTS.find((c) => c.id === callClientId) || CLIENTS[0];
  let breadcrumb = ["Home"];
  if (activePage === "call-prep") breadcrumb = ["Clients", `${currentClient.name} · Call brief`];
  else if (activePage === "design-system") breadcrumb = ["Design System"];
  else if (APP_INFO[activePage]) breadcrumb = [APP_INFO[activePage].label];

  return (
    <div className="app">
      <Sidebar
        activePage={activePage}
        activeRole={activeRole}
        isOpen={menuOpen}
        onNavigate={handleNavigate}
        onChangeRole={handleChangeRole}
        onClose={() => setMenuOpen(false)}
      />

      <div className="main-wrap">
        <TopBar
          breadcrumb={breadcrumb}
          activeRole={activeRole}
          theme={theme}
          onOpenMenu={() => setMenuOpen(true)}
          onToggleRole={() => handleChangeRole(roleId === "producer" ? "editor" : "producer")}
          onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        />

        {activePage === "home" && (
          <HomePage
            activeRole={activeRole}
            onNavigate={handleNavigate}
            onOpenCall={handleOpenCall}
          />
        )}

        {activePage === "call-prep" && (
          <CallPrepPage
            clientId={callClientId}
            activeRole={activeRole}
            onSelectClient={setCallClientId}
            onToast={showToast}
          />
        )}

        {activePage === "design-system" && <DesignSystemPage onToast={showToast} />}
        {activePage === "projects" && <ProjectsPage onOpenCall={handleOpenCall} />}
        {activePage === "clients" && (
          <ClientsPage activeRole={activeRole} onOpenCall={handleOpenCall} />
        )}
        {activePage === "finance" && <FinancePage onOpenCall={handleOpenCall} />}
        {activePage === "hiring" && <HiringPage onOpenCall={handleOpenCall} />}
        {activePage === "sales" && <SalesPage onOpenCall={handleOpenCall} />}
      </div>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
