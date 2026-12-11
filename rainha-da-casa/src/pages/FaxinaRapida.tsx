import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Pause, Play, RotateCcw } from "lucide-react";
import TopBar from "../components/TopBar";
import Screen from "../components/Screen";
import { faxinaRapidaTasks } from "../data/mock";
import { PrimaryButton } from "../components/ui";

const DURATION = 15 * 60;

function pickTask() {
  return faxinaRapidaTasks[Math.floor(Math.random() * faxinaRapidaTasks.length)];
}

export default function FaxinaRapida() {
  const [task, setTask] = useState(pickTask);
  const [secondsLeft, setSecondsLeft] = useState(DURATION);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            setRunning(false);
            setFinished(true);
            if (intervalRef.current) clearInterval(intervalRef.current);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const reset = () => {
    setRunning(false);
    setFinished(false);
    setSecondsLeft(DURATION);
    setTask(pickTask());
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const progress = 1 - secondsLeft / DURATION;

  return (
    <div className="flex h-full flex-col">
      <TopBar title="Faxina rápida" subtitle="15 minutos focados" />
      <Screen className="flex flex-col items-center">
        {!finished ? (
          <>
            <div className="mt-4 rounded-2xl surface-card px-5 py-3 text-center">
              <p className="text-[11px] font-bold uppercase tracking-wide text-clay-600">Sua tarefa</p>
              <p className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">{task}</p>
            </div>

            <div className="relative my-8 flex h-56 w-56 items-center justify-center">
              <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                <circle cx="100" cy="100" r="88" fill="none" stroke="var(--surface-soft)" strokeWidth="14" />
                <motion.circle
                  cx="100"
                  cy="100"
                  r="88"
                  fill="none"
                  stroke="url(#grad)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 88}
                  animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - progress) }}
                  transition={{ duration: 0.4 }}
                />
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="var(--color-clay-400)" />
                    <stop offset="1" stopColor="var(--color-clay-700)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-display text-4xl font-extrabold tabular-nums text-[var(--text-primary)]">
                  {minutes}:{seconds.toString().padStart(2, "0")}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">restantes</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={reset} className="flex h-12 w-12 items-center justify-center rounded-full surface-card">
                <RotateCcw size={18} className="text-[var(--text-secondary)]" />
              </button>
              <button
                onClick={() => setRunning((r) => !r)}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-clay-500 to-clay-700 text-white shadow-lg shadow-clay-600/30 active:scale-95 transition-transform"
              >
                {running ? <Pause size={24} /> : <Play size={24} className="ml-0.5" />}
              </button>
              <button
                onClick={() => setFinished(true)}
                className="flex h-12 w-12 items-center justify-center rounded-full surface-card"
              >
                <Check size={18} className="text-sage-600" />
              </button>
            </div>
            <p className="mt-6 max-w-[260px] text-center text-xs text-[var(--text-secondary)]">
              Escolha uma só tarefa pequena e foque só nela até o tempo acabar. Não precisa ser perfeito.
            </p>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 14 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-sage-500 text-white"
            >
              <Check size={34} />
            </motion.span>
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">Faxina concluída!</h2>
            <p className="max-w-[260px] text-sm text-[var(--text-secondary)]">
              15 minutos bem usados já fazem diferença. Quer encarar outra rodada?
            </p>
            <PrimaryButton className="w-full max-w-[240px]" onClick={reset}>
              Nova faxina rápida
            </PrimaryButton>
          </div>
        )}
      </Screen>
    </div>
  );
}
