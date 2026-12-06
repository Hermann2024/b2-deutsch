import { NavLink, Outlet } from "react-router-dom";
import {
  BookOpen,
  ClipboardCheck,
  Headphones,
  Home,
  MessageCircle,
  PenLine,
  Sparkles,
  Trophy,
} from "lucide-react";

const NAV = [
  { to: "/", label: "Accueil", short: "Home", icon: Home, end: true },
  { to: "/vocab", label: "Vocab", short: "Vocab", icon: Sparkles },
  { to: "/grammaire", label: "Grammaire", short: "Gram", icon: BookOpen },
  { to: "/lesen", label: "Lesen", short: "Lesen", icon: BookOpen },
  { to: "/horen", label: "Hören", short: "Hören", icon: Headphones },
  { to: "/schreiben", label: "Schreiben", short: "Write", icon: PenLine },
  { to: "/sprechen", label: "Sprechen", short: "Oral", icon: MessageCircle },
  { to: "/examen", label: "Examen", short: "Exam", icon: ClipboardCheck },
  { to: "/progres", label: "Progrès", short: "XP", icon: Trophy },
];

function NavItems({ compact = false }: { compact?: boolean }) {
  return (
    <>
      {NAV.map(({ to, label, short, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <Icon size={compact ? 18 : 20} strokeWidth={2.2} />
          <span className="nav-label-full">{label}</span>
          <span className="nav-label-short">{short}</span>
        </NavLink>
      ))}
    </>
  );
}

export function Layout() {
  return (
    <div className="app-shell">
      <aside className="side-nav" aria-label="Navigation principale">
        <div className="brand side-brand">
          <span className="brand-mark">B2</span>
          <div>
            <p className="brand-name">Deutsch Trainer</p>
            <p className="brand-sub">Goethe · telc</p>
          </div>
        </div>
        <nav className="side-nav-list">
          <NavItems />
        </nav>
      </aside>

      <div className="app-main-col">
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
      </div>

      <nav className="bottom-nav" aria-label="Navigation">
        <NavItems compact />
      </nav>
    </div>
  );
}
