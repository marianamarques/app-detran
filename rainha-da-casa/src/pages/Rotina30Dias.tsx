import { motion } from "framer-motion";
import { Check } from "lucide-react";
import TopBar from "../components/TopBar";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import { routinePlan } from "../data/mock";
import { Card } from "../components/ui";

const themeColor: Record<string, string> = {
  Limpeza: "bg-clay-500/15 text-clay-600",
  Organização: "bg-gold-500/15 text-gold-600",
  Lavanderia: "bg-sage-500/15 text-sage-600",
  "Economia doméstica": "bg-ink-500/15 text-ink-600",
};

export default function Rotina30Dias() {
  const { routineProgress, toggleRoutineDay } = useApp();
  const doneCount = routineProgress.length;
  const nextDay = routinePlan.find((d) => !routineProgress.includes(d.day)) ?? routinePlan[0];

  return (
    <div className="flex h-full flex-col">
      <TopBar title="Rotina da casa em 30 dias" subtitle={`${doneCount} de 30 dias concluídos`} />
      <Screen>
        <Card className="mb-5 bg-gradient-to-br from-clay-600 to-clay-800 border-0 text-white">
          <p className="text-xs text-white/70">Hoje é o seu dia</p>
          <p className="font-display text-2xl font-extrabold">Dia {nextDay.day}</p>
          <p className="mt-1 text-sm text-white/85">{nextDay.task}</p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/20">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(doneCount / 30) * 100}%` }}
              transition={{ duration: 0.6 }}
              className="h-full rounded-full bg-white"
            />
          </div>
        </Card>

        <div className="grid grid-cols-5 gap-2">
          {routinePlan.map((d) => {
            const done = routineProgress.includes(d.day);
            return (
              <button
                key={d.day}
                onClick={() => toggleRoutineDay(d.day)}
                title={d.task}
                className={`flex aspect-square flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-bold transition-colors ${
                  done ? "bg-clay-600 text-white" : "surface-card text-[var(--text-primary)]"
                }`}
              >
                {done ? <Check size={14} /> : d.day}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {Object.keys(themeColor).map((t) => (
            <span key={t} className={`rounded-full px-3 py-1 text-[11px] font-semibold ${themeColor[t]}`}>
              {t}
            </span>
          ))}
        </div>
      </Screen>
    </div>
  );
}
