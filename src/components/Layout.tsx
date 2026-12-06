import { NavLink, Outlet } from "react-router-dom";
import {
  BookOpen,
  Headphones,
  Home,
  MessageCircle,
  PenLine,
  Sparkles,
  Trophy,
} from "lucide-react";

const NAV = [
  { to: "/", label: "Accueil", icon: Home, end: true },
  { to: "/vocab", label: "Vocab", icon: Sparkles },
  { to: "/grammaire", label: "Grammaire", icon: BookOpen },
  { to: "/lesen", label: "Lesen", icon: BookOpen },
  { to: "/horen", label: "Hören", icon: Headphones },
  { to: "/schreiben", label: "Schreiben", icon: PenLine },
  { to: "/sprechen", label: "Sprechen", icon: MessageCircle },
  { to: "/progres", label: "Progrès", icon: Trophy },
];

export function Layout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">B2</span>
          <div>
            <p className="brand-name">Deutsch Trainer</p>
            <p className="brand-sub">Goethe · telc</p>
          </div>
        </div>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <nav className="bottom-nav" aria-label="Navigation">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          >
            <Icon size={18} strokeWidth={2.2} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
