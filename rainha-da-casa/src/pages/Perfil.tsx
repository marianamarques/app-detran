import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CalendarCheck2, ChevronRight, LogOut, Moon, Sparkles, Sun, Timer, Users } from "lucide-react";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import { Avatar, Card } from "../components/ui";

export default function Perfil() {
  const { user, theme, toggleTheme, logout, family } = useApp();
  const navigate = useNavigate();

  return (
    <Screen>
      <div className="mb-5 flex flex-col items-center safe-top">
        <Avatar initials={user.avatarInitials} size={84} />
        <h1 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">{user.name}</h1>
        <p className="text-xs text-[var(--text-secondary)]">{user.home}</p>
      </div>

      <Card className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-soft)]">
            {theme === "dark" ? <Moon size={17} className="text-clay-500" /> : <Sun size={17} className="text-gold-500" />}
          </span>
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">Tema {theme === "dark" ? "escuro" : "claro"}</p>
            <p className="text-xs text-[var(--text-secondary)]">Ajuste a aparência do app</p>
          </div>
        </div>
        <button onClick={toggleTheme} className={`relative h-7 w-12 rounded-full transition-colors ${theme === "dark" ? "bg-clay-600" : "bg-ink-200"}`}>
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-1 h-5 w-5 rounded-full bg-white shadow"
            style={{ left: theme === "dark" ? 22 : 4 }}
          />
        </button>
      </Card>

      <div className="mb-4 overflow-hidden rounded-3xl surface-card">
        <Link to="/familia" className="flex items-center gap-3 border-b border-[var(--border-soft)] px-4 py-3.5">
          <Users size={17} className="text-[var(--text-secondary)]" />
          <span className="flex-1 text-sm font-medium text-[var(--text-primary)]">Família ({family.length})</span>
          <ChevronRight size={16} className="text-[var(--text-secondary)]" />
        </Link>
        <Link to="/cardapio" className="flex items-center gap-3 border-b border-[var(--border-soft)] px-4 py-3.5">
          <span className="w-[17px]" />
          <span className="flex-1 text-sm font-medium text-[var(--text-primary)]">Cardápio da semana</span>
          <ChevronRight size={16} className="text-[var(--text-secondary)]" />
        </Link>
        <Link to="/faxina-rapida" className="flex items-center gap-3 border-b border-[var(--border-soft)] px-4 py-3.5">
          <Timer size={17} className="text-[var(--text-secondary)]" />
          <span className="flex-1 text-sm font-medium text-[var(--text-primary)]">Faxina rápida de 15 min</span>
          <ChevronRight size={16} className="text-[var(--text-secondary)]" />
        </Link>
        <Link to="/rotina-30-dias" className="flex items-center gap-3 border-b border-[var(--border-soft)] px-4 py-3.5">
          <CalendarCheck2 size={17} className="text-[var(--text-secondary)]" />
          <span className="flex-1 text-sm font-medium text-[var(--text-primary)]">Rotina de 30 dias</span>
          <ChevronRight size={16} className="text-[var(--text-secondary)]" />
        </Link>
        <Link to="/diagnostico" className="flex items-center gap-3 px-4 py-3.5">
          <Sparkles size={17} className="text-[var(--text-secondary)]" />
          <span className="flex-1 text-sm font-medium text-[var(--text-primary)]">Refazer diagnóstico</span>
          <ChevronRight size={16} className="text-[var(--text-secondary)]" />
        </Link>
      </div>

      <button
        onClick={() => {
          logout();
          navigate("/login", { replace: true });
        }}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500/10 py-3.5 text-sm font-semibold text-red-600"
      >
        <LogOut size={16} /> Sair da conta
      </button>

      <p className="mt-4 text-center text-[10px] text-[var(--text-secondary)]/70">Rainha da Casa · Protótipo v0.1</p>
    </Screen>
  );
}
