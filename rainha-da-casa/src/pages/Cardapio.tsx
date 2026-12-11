import { useState } from "react";
import { motion } from "framer-motion";
import { Coffee, Soup, UtensilsCrossed } from "lucide-react";
import TopBar from "../components/TopBar";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import { Card } from "../components/ui";

const today = new Date().toLocaleDateString("pt-BR", { weekday: "long" });
const todayCapitalized = today.charAt(0).toUpperCase() + today.slice(1);

export default function Cardapio() {
  const { meals } = useApp();
  const [active, setActive] = useState(() => {
    const idx = meals.findIndex((m) => todayCapitalized.startsWith(m.day));
    return idx >= 0 ? idx : 0;
  });

  const meal = meals[active];

  return (
    <div className="flex h-full flex-col">
      <TopBar title="Cardápio da semana" subtitle="Planejamento de refeições" />
      <Screen>
        <div className="mb-5 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {meals.map((m, i) => (
            <button
              key={m.day}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-2xl px-4 py-2.5 text-xs font-bold transition-colors ${
                active === i ? "bg-clay-600 text-white" : "surface-card text-[var(--text-secondary)]"
              }`}
            >
              {m.day.slice(0, 3)}
            </button>
          ))}
        </div>

        <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <p className="px-1 font-display text-lg font-bold text-[var(--text-primary)]">{meal.day}-feira</p>

          <Card className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-600">
              <Coffee size={19} />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--text-secondary)]">Café da manhã</p>
              <p className="text-sm font-semibold text-[var(--text-primary)]">{meal.cafe}</p>
            </div>
          </Card>

          <Card className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-clay-500/15 text-clay-600">
              <UtensilsCrossed size={19} />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--text-secondary)]">Almoço</p>
              <p className="text-sm font-semibold text-[var(--text-primary)]">{meal.almoco}</p>
            </div>
          </Card>

          <Card className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage-500/15 text-sage-600">
              <Soup size={19} />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--text-secondary)]">Jantar</p>
              <p className="text-sm font-semibold text-[var(--text-primary)]">{meal.janta}</p>
            </div>
          </Card>
        </motion.div>

        <button className="mt-5 w-full rounded-2xl surface-card py-3 text-sm font-semibold text-[var(--text-primary)]">
          Gerar lista de compras da semana
        </button>
      </Screen>
    </div>
  );
}
