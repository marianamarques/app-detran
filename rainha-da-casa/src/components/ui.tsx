import { useState, type ButtonHTMLAttributes } from "react";
import * as Icons from "lucide-react";
import clsx from "clsx";

export function DynamicIcon({ name, ...props }: { name: string; size?: number; className?: string; strokeWidth?: number }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.CircleHelp;
  return <Icon {...props} />;
}

const statusMap: Record<string, { label: string; classes: string; dot: string }> = {
  pendente: { label: "Pendente", classes: "bg-gold-500/15 text-gold-600 dark:text-gold-300", dot: "bg-gold-500" },
  feita: { label: "Feita", classes: "bg-sage-500/15 text-sage-600 dark:text-sage-300", dot: "bg-sage-500" },
  paga: { label: "Paga", classes: "bg-sage-500/15 text-sage-600 dark:text-sage-300", dot: "bg-sage-500" },
  vencida: { label: "Vencida", classes: "bg-red-500/12 text-red-600 dark:text-red-400", dot: "bg-red-500" },
};

export function StatusPill({ status, onDark = false }: { status: string; onDark?: boolean }) {
  const s = statusMap[status] ?? { label: status, classes: "bg-ink-400/15 text-ink-500", dot: "bg-ink-400" };
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold",
        onDark ? "bg-white/20 text-white backdrop-blur-sm ring-1 ring-white/25" : s.classes
      )}
    >
      <span className={clsx("h-1.5 w-1.5 rounded-full", onDark ? "bg-white" : s.dot)} />
      {s.label}
    </span>
  );
}

export function PrimaryButton({
  children,
  className,
  loading,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      {...props}
      disabled={props.disabled || loading}
      className={clsx(
        "relative flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-clay-500 to-clay-700 px-5 py-3.5 font-semibold text-white shadow-lg shadow-clay-600/25 transition-all active:scale-[0.98] disabled:opacity-60",
        className
      )}
    >
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
      {children}
    </button>
  );
}

export function GhostButton({ children, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={clsx(
        "flex items-center justify-center gap-2 rounded-2xl surface-card px-5 py-3.5 font-semibold text-[var(--text-primary)] transition-all active:scale-[0.98]",
        className
      )}
    >
      {children}
    </button>
  );
}

export function Card({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...props} className={clsx("surface-card rounded-3xl p-4", className)}>
      {children}
    </div>
  );
}

export function EmptyState({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 px-6 text-center">
      <div className="h-16 w-16 rounded-full bg-clay-500/10 flex items-center justify-center">
        <DynamicIcon name={icon} size={28} className="text-clay-600" />
      </div>
      <p className="font-display font-bold text-[var(--text-primary)]">{title}</p>
      <p className="text-sm text-[var(--text-secondary)] max-w-[240px]">{desc}</p>
    </div>
  );
}

export function Avatar({
  src,
  initials,
  size = 44,
  gradient = "from-clay-400 to-clay-600",
}: {
  src?: string;
  initials: string;
  size?: number;
  gradient?: string;
}) {
  const [errored, setErrored] = useState(false);
  return src && !errored ? (
    <img
      src={src}
      alt=""
      onError={() => setErrored(true)}
      className="rounded-full object-cover ring-2 ring-white/30"
      style={{ width: size, height: size }}
    />
  ) : (
    <div
      className={clsx("flex items-center justify-center rounded-full bg-gradient-to-br font-display font-bold text-white", gradient)}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </div>
  );
}

export function currency(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
