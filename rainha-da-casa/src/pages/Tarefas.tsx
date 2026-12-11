import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import { Avatar, DynamicIcon, EmptyState } from "../components/ui";
import type { ChoreTask } from "../data/mock";

const categoryIcon: Record<string, string> = {
  Limpeza: "SprayCan",
  Cozinha: "CookingPot",
  Lavanderia: "Shirt",
  Organização: "Boxes",
  Compras: "ShoppingBasket",
  Pets: "PawPrint",
};

const roomIcon: Record<ChoreTask["room"], string> = {
  Cozinha: "CookingPot",
  Banheiros: "ShowerHead",
  Sala: "Sofa",
  Quartos: "BedDouble",
  Lavanderia: "Shirt",
  "Área externa": "Trees",
};

const roomOrder: ChoreTask["room"][] = ["Cozinha", "Banheiros", "Sala", "Quartos", "Lavanderia", "Área externa"];

export default function Tarefas() {
  const { tasks, family, toggleTask } = useApp();
  const [view, setView] = useState<"pessoa" | "ambiente">("pessoa");
  const [filter, setFilter] = useState<string>("todos");

  const filtered = filter === "todos" ? tasks : tasks.filter((t) => t.assignedTo === filter);
  const pending = filtered.filter((t) => t.status === "pendente");
  const done = filtered.filter((t) => t.status === "feita");

  const byRoom = roomOrder
    .map((room) => ({ room, items: pending.filter((t) => t.room === room).sort((a, b) => a.sequence - b.sequence) }))
    .filter((g) => g.items.length > 0);

  return (
    <Screen>
      <div className="mb-4 flex items-center justify-between safe-top">
        <div>
          <h1 className="font-display text-xl font-extrabold text-[var(--text-primary)]">Tarefas da casa</h1>
          <p className="text-xs text-[var(--text-secondary)]">{pending.length} pendentes · {done.length} concluídas</p>
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-clay-500 to-clay-700 text-white shadow-lg shadow-clay-600/30 active:scale-90 transition-transform" aria-label="Nova tarefa">
          <Plus size={18} />
        </button>
      </div>

      <div className="mb-4 flex rounded-2xl surface-card p-1">
        <button
          onClick={() => setView("pessoa")}
          className={`flex-1 rounded-xl py-2 text-xs font-bold transition-colors ${view === "pessoa" ? "bg-clay-600 text-white" : "text-[var(--text-secondary)]"}`}
        >
          Por pessoa
        </button>
        <button
          onClick={() => setView("ambiente")}
          className={`flex-1 rounded-xl py-2 text-xs font-bold transition-colors ${view === "ambiente" ? "bg-clay-600 text-white" : "text-[var(--text-secondary)]"}`}
        >
          Por ambiente
        </button>
      </div>

      {view === "pessoa" && (
        <div className="mb-4 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => setFilter("todos")}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              filter === "todos" ? "bg-clay-600 text-white" : "surface-card text-[var(--text-secondary)]"
            }`}
          >
            Todos
          </button>
          {family.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full py-1.5 pl-1.5 pr-3.5 text-xs font-semibold transition-colors ${
                filter === f.id ? "bg-clay-600 text-white" : "surface-card text-[var(--text-secondary)]"
              }`}
            >
              <Avatar initials={f.name[0]} gradient={f.color} size={22} />
              {f.name}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState icon="ListChecks" title="Nada por aqui" desc="Nenhuma tarefa para essa pessoa ainda." />
      ) : view === "pessoa" ? (
        <div className="space-y-5">
          {pending.length > 0 && (
            <div className="space-y-2">
              {pending.map((t, i) => {
                const member = family.find((f) => f.id === t.assignedTo);
                return (
                  <motion.button
                    key={t.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => toggleTask(t.id)}
                    className="flex w-full items-center gap-3 rounded-3xl surface-card p-3.5 text-left"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-clay-400" />
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-clay-500/10 text-clay-600">
                      <DynamicIcon name={categoryIcon[t.category]} size={17} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-[var(--text-primary)]">{t.title}</span>
                      <span className="block truncate text-xs text-[var(--text-secondary)]">
                        {member?.name} · {t.time ?? t.frequency}
                      </span>
                    </span>
                    {member && <Avatar initials={member.name[0]} gradient={member.color} size={28} />}
                  </motion.button>
                );
              })}
            </div>
          )}

          {done.length > 0 && (
            <div>
              <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">Concluídas</p>
              <div className="space-y-2">
                {done.map((t) => {
                  const member = family.find((f) => f.id === t.assignedTo);
                  return (
                    <button
                      key={t.id}
                      onClick={() => toggleTask(t.id)}
                      className="flex w-full items-center gap-3 rounded-3xl surface-card p-3.5 text-left opacity-60"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-500 text-white">
                        <Check size={14} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-[var(--text-primary)] line-through">{t.title}</span>
                        <span className="block truncate text-xs text-[var(--text-secondary)]">{member?.name}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <p className="rounded-2xl bg-clay-500/[0.06] px-3.5 py-2.5 text-xs text-clay-700">
            Método de Limpeza Inteligente: siga a sequência de cada cômodo, um de cada vez.
          </p>
          {byRoom.map((group) => (
            <div key={group.room}>
              <div className="mb-2 flex items-center gap-2 px-1">
                <DynamicIcon name={roomIcon[group.room]} size={15} className="text-clay-600" />
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">{group.room}</p>
              </div>
              <div className="space-y-2">
                {group.items.map((t) => {
                  const member = family.find((f) => f.id === t.assignedTo);
                  return (
                    <button
                      key={t.id}
                      onClick={() => toggleTask(t.id)}
                      className="flex w-full items-center gap-3 rounded-3xl surface-card p-3.5 text-left"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-clay-500/15 text-[11px] font-bold text-clay-700">
                        {t.sequence}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-[var(--text-primary)]">{t.title}</span>
                        <span className="block truncate text-xs text-[var(--text-secondary)]">{member?.name}</span>
                      </span>
                      {member && <Avatar initials={member.name[0]} gradient={member.color} size={28} />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </Screen>
  );
}
