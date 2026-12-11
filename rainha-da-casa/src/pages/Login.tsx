import { useState } from "react";
import { motion } from "framer-motion";
import { Crown, Lock, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { PrimaryButton } from "../components/ui";

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("mariana@familia.com");
  const [password, setPassword] = useState("••••••••");
  const [loading, setLoading] = useState(false);

  const doLogin = async () => {
    setLoading(true);
    await login();
    setLoading(false);
    // Guards (RequireAuth) route to /diagnostico automatically when it's not done yet.
    navigate("/home", { replace: true });
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto no-scrollbar bg-[var(--bg)]">
      <div className="relative h-48 shrink-0 overflow-hidden bg-gradient-to-br from-clay-600 to-clay-800">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute bottom-0 left-0 h-28 w-28 rounded-full bg-black/10 blur-2xl" />
        <div className="relative flex h-full flex-col justify-end p-6">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg">
            <Crown size={22} className="text-clay-600" fill="currentColor" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-white">Tenha a casa sempre em ordem</h1>
          <p className="text-sm text-white/75">Sem passar o dia inteiro limpando</p>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex-1 px-6 pt-6 pb-8 flex flex-col gap-4">
        <label className="flex items-center gap-3 rounded-2xl surface-card px-4 py-3.5">
          <User size={18} className="text-[var(--text-secondary)]" />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail"
            className="flex-1 bg-transparent text-sm font-medium text-[var(--text-primary)] outline-none"
          />
        </label>
        <label className="flex items-center gap-3 rounded-2xl surface-card px-4 py-3.5">
          <Lock size={18} className="text-[var(--text-secondary)]" />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Senha"
            className="flex-1 bg-transparent text-sm font-medium text-[var(--text-primary)] outline-none"
          />
        </label>

        <div className="flex justify-end">
          <button className="text-xs font-semibold text-clay-600">Esqueci minha senha</button>
        </div>

        <PrimaryButton onClick={doLogin} loading={loading} className="mt-1 w-full">
          {loading ? "Entrando…" : "Entrar"}
        </PrimaryButton>

        <p className="mt-auto pt-6 text-center text-xs text-[var(--text-secondary)]">
          Ainda não tem conta? <span className="font-semibold text-clay-600">Cadastre sua família</span>
        </p>
        <p className="text-center text-[10px] text-[var(--text-secondary)]/70">
          Protótipo — qualquer e-mail/senha entra no app de demonstração.
        </p>
      </motion.div>
    </div>
  );
}
