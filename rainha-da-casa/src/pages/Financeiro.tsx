import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import { Card, DynamicIcon, PrimaryButton, StatusPill, currency } from "../components/ui";
import type { Bill } from "../data/mock";

const filters = [
  { id: "todos", label: "Todas" },
  { id: "pendente", label: "Pendentes" },
  { id: "paga", label: "Pagas" },
] as const;

export default function Financeiro() {
  const { bills, payBill, pendingBillsTotal } = useApp();
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("todos");
  const [selected, setSelected] = useState<Bill | null>(null);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);

  const filtered = bills.filter((b) => {
    if (filter === "todos") return true;
    if (filter === "pendente") return b.status !== "paga";
    return b.status === "paga";
  });

  const openBill = (b: Bill) => {
    setSelected(b);
    setPaid(false);
  };

  const confirmPay = async () => {
    if (!selected) return;
    setPaying(true);
    await payBill(selected.id);
    setPaying(false);
    setPaid(true);
  };

  return (
    <div className="relative flex h-full flex-col">
      <Screen>
        <div className="mb-4 safe-top">
          <h1 className="font-display text-xl font-extrabold text-[var(--text-primary)]">Finanças da casa</h1>
          <p className="text-xs text-[var(--text-secondary)]">Contas, assinaturas e gastos do mês</p>
        </div>

        <Card className="mb-5 bg-gradient-to-br from-ink-900 to-ink-800 border-0 text-white">
          <p className="text-xs text-white/60">Em aberto este mês</p>
          <p className="font-display text-2xl font-extrabold">{currency(pendingBillsTotal)}</p>
          <p className="mt-1 text-[11px] text-white/50">{bills.filter((b) => b.status !== "paga").length} contas pendentes</p>
        </Card>

        <div className="mb-4 flex gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                filter === f.id ? "bg-clay-600 text-white" : "surface-card text-[var(--text-secondary)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((b, i) => (
            <motion.div key={b.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <button onClick={() => openBill(b)} className="block w-full text-left">
                <Card className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-soft)]">
                    <DynamicIcon name={b.icon} size={19} className="text-[var(--text-primary)]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold text-[var(--text-primary)]">{b.title}</p>
                      <p className="shrink-0 font-display text-sm font-bold text-[var(--text-primary)]">{currency(b.value)}</p>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-[var(--text-secondary)]">{b.category} · {b.dueDate}</p>
                      <StatusPill status={b.status} />
                    </div>
                  </div>
                </Card>
              </button>
            </motion.div>
          ))}
        </div>
      </Screen>

      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !paying && setSelected(null)}
              className="absolute inset-0 z-40 bg-black/40"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute inset-x-0 bottom-0 z-50 max-h-[85%] overflow-y-auto rounded-t-3xl surface-card p-5 safe-bottom"
            >
              {!paying && !paid && (
                <>
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-display text-base font-bold text-[var(--text-primary)]">{selected.title}</p>
                    <button onClick={() => setSelected(null)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-soft)]">
                      <X size={15} />
                    </button>
                  </div>
                  <p className="mb-1 font-display text-3xl font-extrabold text-[var(--text-primary)]">{currency(selected.value)}</p>
                  <p className="mb-5 text-xs text-[var(--text-secondary)]">Vencimento {selected.dueDate} · {selected.category}</p>
                  {selected.status === "paga" ? (
                    <div className="rounded-2xl bg-sage-500/10 px-4 py-3 text-center text-sm font-semibold text-sage-600">
                      Esta conta já está paga ✓
                    </div>
                  ) : (
                    <PrimaryButton className="w-full" onClick={confirmPay}>
                      Pagar com Pix
                    </PrimaryButton>
                  )}
                </>
              )}

              {paying && (
                <div className="flex flex-col items-center gap-4 py-10">
                  <span className="h-12 w-12 animate-spin rounded-full border-4 border-clay-200 border-t-clay-600" />
                  <p className="text-sm font-semibold text-[var(--text-primary)]">Processando pagamento…</p>
                </div>
              )}

              {paid && (
                <div className="flex flex-col items-center gap-4 py-8">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 14 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-sage-500 text-white"
                  >
                    <Check size={30} />
                  </motion.span>
                  <p className="font-display text-lg font-bold text-[var(--text-primary)]">Pagamento confirmado!</p>
                  <PrimaryButton className="w-full" onClick={() => setSelected(null)}>
                    Concluir
                  </PrimaryButton>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
