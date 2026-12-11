import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import { Card, DynamicIcon, currency } from "../components/ui";

const categoryIcon: Record<string, string> = {
  Hortifruti: "Carrot",
  Açougue: "Beef",
  Padaria: "Croissant",
  Limpeza: "SprayCan",
  Mercearia: "ShoppingBasket",
  Higiene: "Droplets",
};

export default function Compras() {
  const { shopping, toggleShoppingItem, shoppingTotal } = useApp();
  const [newItem, setNewItem] = useState("");

  const pending = shopping.filter((i) => !i.checked);
  const checked = shopping.filter((i) => i.checked);
  const checkedTotal = checked.reduce((s, i) => s + i.price, 0);

  const byCategory = pending.reduce<Record<string, typeof pending>>((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});

  return (
    <Screen>
      <div className="mb-4 safe-top">
        <h1 className="font-display text-xl font-extrabold text-[var(--text-primary)]">Lista de compras</h1>
        <p className="text-xs text-[var(--text-secondary)]">{pending.length} itens para comprar</p>
      </div>

      <Card className="mb-5 bg-gradient-to-br from-ink-900 to-ink-800 border-0 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-white/60">Total estimado</p>
            <p className="font-display text-2xl font-extrabold">{currency(shoppingTotal)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/60">Já no carrinho</p>
            <p className="font-display text-lg font-bold text-gold-300">{currency(checkedTotal)}</p>
          </div>
        </div>
      </Card>

      <div className="mb-4 flex gap-2">
        <input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Adicionar item..."
          className="flex-1 rounded-2xl border border-[var(--border-soft)] bg-transparent px-4 py-3 text-sm text-[var(--text-primary)] outline-none"
        />
        <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-clay-500 to-clay-700 text-white shadow-lg shadow-clay-600/30 active:scale-90 transition-transform">
          <Plus size={18} />
        </button>
      </div>

      <div className="space-y-5">
        {Object.entries(byCategory).map(([cat, items]) => (
          <div key={cat}>
            <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">{cat}</p>
            <div className="space-y-2">
              {items.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => toggleShoppingItem(item.id)}
                  className="flex w-full items-center gap-3 rounded-2xl surface-card p-3 text-left"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-clay-400" />
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-500/10 text-sage-600">
                    <DynamicIcon name={categoryIcon[item.category]} size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-[var(--text-primary)]">{item.name}</span>
                    <span className="block truncate text-xs text-[var(--text-secondary)]">{item.qty}</span>
                  </span>
                  <span className="shrink-0 text-sm font-bold text-[var(--text-primary)]">{currency(item.price)}</span>
                </motion.button>
              ))}
            </div>
          </div>
        ))}

        {checked.length > 0 && (
          <div>
            <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">No carrinho</p>
            <div className="space-y-2">
              {checked.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleShoppingItem(item.id)}
                  className="flex w-full items-center gap-3 rounded-2xl surface-card p-3 text-left opacity-60"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-sage-500 text-white">
                    <Check size={12} />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[var(--text-primary)] line-through">{item.name}</span>
                  <span className="shrink-0 text-sm font-bold text-[var(--text-primary)]">{currency(item.price)}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </Screen>
  );
}
