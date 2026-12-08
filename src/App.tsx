/**
 * App shell: navigation + routing only. Each view lives in src/components/.
 * Routes (hash-based, refresh-safe on any static host):
 *   #/                     Dashboard
 *   #/subjects             My Subjects
 *   #/learn[/topicId]      Study Workspace
 *   #/pyq                  PYQ Library
 *   #/practice[/unit|subject/id]  Practice Centre
 *   #/revision             Revision Centre
 *   #/analytics            Progress Analytics
 *   #/settings[/tab]       Settings
 */
import { useEffect, useState } from "react";
import { LayoutDashboard, Library, BookOpenText, FileQuestion, ListChecks, RefreshCcw, BarChart3, Settings as SettingsIcon, Menu, X, Moon, Sun } from "lucide-react";
import { AppProvider, navigate, subjectStats, useApp } from "./store/AppState";
import Dashboard, { Subjects } from "./components/Dashboard";
import Workspace from "./components/Workspace";
import PyqLibrary from "./components/PyqLibrary";
import { Practice, Revision } from "./components/Practice";
import Analytics from "./components/Analytics";
import Settings from "./components/Settings";
import { Bar } from "./components/ui";
import { Logo, Splash, Wordmark } from "./components/Brand";

const NAV = [
  { id: "", label: "Dashboard", icon: LayoutDashboard },
  { id: "subjects", label: "My Subjects", icon: Library },
  { id: "learn", label: "Study Workspace", icon: BookOpenText },
  { id: "pyq", label: "PYQ Library", icon: FileQuestion },
  { id: "practice", label: "Practice Centre", icon: ListChecks },
  { id: "revision", label: "Revision Centre", icon: RefreshCcw },
  { id: "analytics", label: "Progress Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];
const MOBILE_TABS = ["", "learn", "pyq", "practice"];

function Shell() {
  const { route, catalog, subject, setSubject, progress, setProgress } = useApp();
  const page = route[0] || "";
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [route.join("/")]);
  const st = subjectStats(subject, progress);
  const isDark = progress.theme === "dark" || (progress.theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  const current = NAV.find((n) => n.id === page) || NAV[0];

  useEffect(() => {
    document.title = `${current.label} · $tudyHub`;
  }, [current.label]);

  const sidebar = (
    <aside className={`sidebar ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
      <div className="brand">
        <a href="#/" className="brand-link" aria-label="$tudyHub home">
          <Logo size={38} />
          <Wordmark />
        </a>
        <button className="icon-btn only-mobile" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <X size={18} />
        </button>
      </div>

      <label className="subject-switch">
        <span>Current subject</span>
        <select
          value={subject.id}
          onChange={(e) => {
            setSubject(e.target.value);
            if (page === "learn") navigate("learn");
          }}
        >
          {catalog.subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.code} · {s.name}
              {s.units.length === 0 ? " (not loaded)" : ""}
            </option>
          ))}
        </select>
      </label>

      <nav className="main-nav">
        {NAV.map(({ id, label, icon: Icon }) => (
          <a key={id} href={`#/${id}`} className={page === id ? "active" : ""} aria-current={page === id ? "page" : undefined}>
            <Icon size={18} /> <span>{label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-foot">
        <div className="side-progress">
          <div className="side-progress-row">
            <span>{subject.code}</span>
            <strong>{st.percent}%</strong>
          </div>
          <Bar value={st.percent} label="Subject progress" />
          <span className="muted small">
            {st.completed}/{st.total} topics completed
          </span>
        </div>
        <button className="btn btn-ghost btn-sm btn-block" onClick={() => setProgress((p) => ({ ...p, theme: isDark ? "light" : "dark" }))}>
          {isDark ? <Sun size={15} /> : <Moon size={15} />} {isDark ? "Light" : "Dark"} theme
        </button>
      </div>
    </aside>
  );

  return (
    <div className="app">
      {sidebar}
      {menuOpen && <div className="scrim" onClick={() => setMenuOpen(false)} />}
      <div className="main">
        <header className="topbar only-mobile">
          <button className="icon-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <a href="#/" className="topbar-logo" aria-label="$tudyHub home">
            <Logo size={28} />
          </a>
          <span className="topbar-title">{current.label}</span>
          <span className="chip">{subject.code}</span>
        </header>
        <main id="content">
          {page === "" && <Dashboard />}
          {page === "subjects" && <Subjects />}
          {page === "learn" && <Workspace />}
          {page === "pyq" && <PyqLibrary />}
          {page === "practice" && <Practice />}
          {page === "revision" && <Revision />}
          {page === "analytics" && <Analytics />}
          {page === "settings" && <Settings />}
          {!NAV.some((n) => n.id === page) && (
            <div className="page">
              <h1>Page not found</h1>
              <a href="#/">Back to dashboard</a>
            </div>
          )}
        </main>
      </div>
      <nav className="tabbar only-mobile" aria-label="Quick navigation">
        {NAV.filter((n) => MOBILE_TABS.includes(n.id)).map(({ id, label, icon: Icon }) => (
          <a key={id} href={`#/${id}`} className={page === id ? "active" : ""}>
            <Icon size={20} />
            <span>{label.split(" ")[0] === "Study" ? "Learn" : label.split(" ")[0]}</span>
          </a>
        ))}
        <button onClick={() => setMenuOpen(true)} className={!MOBILE_TABS.includes(page) ? "active" : ""}>
          <Menu size={20} />
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Splash />
      <Shell />
    </AppProvider>
  );
}
