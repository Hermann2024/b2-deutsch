import { useEffect, useId, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  BookOpen,
  ClipboardCheck,
  Headphones,
  Home,
  Menu,
  MessageCircle,
  PenLine,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";

const NAV = [
  { to: "/", label: "Accueil", icon: Home, end: true },
  { to: "/vocab", label: "Vocabulaire", icon: Sparkles },
  { to: "/grammaire", label: "Grammaire", icon: BookOpen },
  { to: "/lesen", label: "Lesen", icon: BookOpen },
  { to: "/horen", label: "Hören", icon: Headphones },
  { to: "/schreiben", label: "Schreiben", icon: PenLine },
  { to: "/sprechen", label: "Sprechen", icon: MessageCircle },
  { to: "/examen", label: "Examen blanc", icon: ClipboardCheck },
  { to: "/progres", label: "Progrès", icon: Trophy },
];

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {NAV.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          onClick={onNavigate}
        >
          <Icon size={20} strokeWidth={2.2} />
          <span className="nav-label-full">{label}</span>
        </NavLink>
      ))}
    </>
  );
}

export function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const panelId = useId();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className={`app-shell ${open ? "menu-open" : ""}`}>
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
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} strokeWidth={2.4} /> : <Menu size={22} strokeWidth={2.4} />}
          </button>
        </header>

        <main className="main">
          <Outlet />
        </main>
      </div>

      <div
        className={`menu-backdrop ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      <nav
        id={panelId}
        className={`mobile-drawer ${open ? "open" : ""}`}
        aria-label="Menu"
        aria-hidden={!open}
      >
        <div className="mobile-drawer-head">
          <p className="eyebrow">Navigation</p>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Fermer"
            onClick={() => setOpen(false)}
          >
            <X size={22} strokeWidth={2.4} />
          </button>
        </div>
        <div className="mobile-drawer-list">
          <NavItems onNavigate={() => setOpen(false)} />
        </div>
      </nav>
    </div>
  );
}
