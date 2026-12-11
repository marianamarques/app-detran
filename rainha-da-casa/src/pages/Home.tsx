import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bell, ChevronRight, Flame, Timer } from "lucide-react";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import { quickActions, routinePlan } from "../data/mock";
import { Avatar, Card, DynamicIcon, currency } from "../components/ui";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Bom dia,";
  if (h < 18) return "Boa tarde,";
  return "Boa noite,";
}

export default function Home() {
  const { user, family, tasks, bills, routineProgress, pendingTasksCount, pendingBillsTotal } = useApp();
  const firstName = user.name.split(" ")[0];
  const todayTasks = tasks.filter((t) => t.status === "pendente").slice(0, 3);
  const nextBill = bills.find((b) => b.status !== "paga");
  const nextRoutineDay = routinePlan.find((d) => !routineProgress.includes(d.day)) ?? routinePlan[0];

  return (
    <Screen padded={false} className="bg-[var(--bg)]">
      <div className="relative overflow-hidden bg-gradient-to-br from-clay-600 to-clay-800 px-5 pb-8 safe-top">
        <div className="absolute -top-10 -right-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-black/10 blur-3xl" />
        <div className="relative flex items-center justify-between">
          <Link to="/perfil" className="flex items-center gap-3">
            <Avatar initials={user.avatarInitials} size={44} />
            <div>
              <p className="text-xs text-white/70">{greeting()}</p>
              <p className="font-display font-bold text-white leading-tight">{firstName}</p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white">
              <Flame size={13} className="text-gold-300" />
              {user.streak}
            </div>
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15 active:scale-90 transition-transform" aria-label="Notificações">
              <Bell size={18} className="text-white" />
            </button>
          </div>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-3xl bg-white/10 p-4 backdrop-blur-md ring-1 ring-white/20">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-white/80">{user.home}</p>
          <p className="mt-1 font-display text-lg font-bold text-white">
            {pendingTasksCount} tarefa{pendingTasksCount !== 1 ? "s" : ""} pendente{pendingTasksCount !== 1 ? "s" : ""} hoje
          </p>
          <div className="mt-3 flex -space-x-2">
            {family.map((f) => (
              <Avatar key={f.id} initials={f.name[0]} gradient={f.color} size={32} />
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 space-y-6 pb-6">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display font-bold text-[15px] text-[var(--text-primary)]">O que fazer</h2>
            <Link to="/tarefas" className="text-xs font-semibold text-clay-600">Ver todas</Link>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((s) => (
              <Link key={s.id} to={s.to}>
                <motion.div whileTap={{ scale: 0.94 }} className="flex flex-col items-center gap-2 rounded-2xl surface-card p-3 text-center">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color}`}>
                    <DynamicIcon name={s.icon} size={20} className="text-white" />
                  </div>
                  <span className="whitespace-nowrap text-[11px] font-semibold leading-tight text-[var(--text-primary)]">{s.title}</span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 font-display font-bold text-[15px] text-[var(--text-primary)]">Seu plano</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/faxina-rapida">
              <motion.div whileTap={{ scale: 0.97 }} className="flex h-full flex-col gap-2 rounded-2xl surface-card p-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-clay-500/12 text-clay-600">
                  <Timer size={18} />
                </span>
                <p className="text-sm font-bold text-[var(--text-primary)]">Faxina rápida</p>
                <p className="text-xs text-[var(--text-secondary)]">15 minutos focados</p>
              </motion.div>
            </Link>
            <Link to="/rotina-30-dias">
              <motion.div whileTap={{ scale: 0.97 }} className="flex h-full flex-col gap-2 rounded-2xl surface-card p-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-600">
                  <DynamicIcon name="CalendarCheck2" size={18} />
                </span>
                <p className="text-sm font-bold text-[var(--text-primary)]">Rotina de 30 dias</p>
                <p className="text-xs text-[var(--text-secondary)]">Dia {nextRoutineDay.day} · {nextRoutineDay.theme}</p>
              </motion.div>
            </Link>
          </div>
        </div>

        {todayTasks.length > 0 && (
          <div>
            <h2 className="mb-3 font-display font-bold text-[15px] text-[var(--text-primary)]">Tarefas de hoje</h2>
            <div className="space-y-2">
              {todayTasks.map((t) => {
                const member = family.find((f) => f.id === t.assignedTo);
                return (
                  <Link key={t.id} to="/tarefas">
                    <Card className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clay-500/10 text-clay-600">
                        <DynamicIcon name="ListChecks" size={17} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[var(--text-primary)]">{t.title}</p>
                        <p className="truncate text-xs text-[var(--text-secondary)]">{member?.name} · {t.time ?? t.frequency}</p>
                      </div>
                      {member && <Avatar initials={member.name[0]} gradient={member.color} size={28} />}
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {nextBill && (
          <Link to="/financeiro">
            <Card className="flex items-center gap-3 border-gold-500/30 bg-gold-500/[0.08]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold-500/20">
                <DynamicIcon name={nextBill.icon} size={19} className="text-gold-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[var(--text-primary)]">Próxima conta: {nextBill.title}</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {currency(pendingBillsTotal)} em aberto este mês
                </p>
              </div>
              <ChevronRight size={18} className="shrink-0 text-[var(--text-secondary)]" />
            </Card>
          </Link>
        )}

        <Card className="flex items-center gap-3 bg-gradient-to-br from-ink-900 to-ink-800 border-0 text-white">
          <DynamicIcon name="UtensilsCrossed" size={22} className="text-gold-400" />
          <div className="flex-1">
            <p className="text-sm font-bold">Cardápio da semana</p>
            <p className="text-xs text-white/60">Confira o que vai ter no jantar de hoje</p>
          </div>
          <Link to="/cardapio">
            <ChevronRight size={16} className="shrink-0 text-white/60" />
          </Link>
        </Card>
      </div>
    </Screen>
  );
}
