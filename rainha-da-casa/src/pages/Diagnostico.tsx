import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import TopBar from "../components/TopBar";
import Screen from "../components/Screen";
import { useApp } from "../context/AppContext";
import { diagnosticQuestions } from "../data/mock";
import { PrimaryButton } from "../components/ui";

export default function Diagnostico() {
  const navigate = useNavigate();
  const { completeDiagnostic } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const total = diagnosticQuestions.length;
  const question = diagnosticQuestions[step];

  const selectOption = (optId: string) => {
    const next = { ...answers, [question.id]: optId };
    setAnswers(next);
    setTimeout(() => {
      if (step < total - 1) {
        setStep((s) => s + 1);
      } else {
        completeDiagnostic(next);
        setDone(true);
      }
    }, 220);
  };

  if (done) {
    return (
      <div className="flex h-full flex-col">
        <Screen className="flex flex-col items-center justify-center gap-5 text-center">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 14 }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-clay-500 to-clay-700 text-white"
          >
            <Sparkles size={32} />
          </motion.span>
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">Seu diagnóstico está pronto</h2>
            <p className="mx-auto mt-2 max-w-[280px] text-sm text-[var(--text-secondary)]">
              Não é preguiça. É falta de método. A sua casa não está contra você — você só nunca teve um
              plano pra seguir.
            </p>
          </div>
          <div className="w-full max-w-[280px] space-y-2 rounded-3xl surface-card p-4 text-left">
            <p className="text-xs font-bold uppercase tracking-wide text-clay-600">Seu plano personalizado inclui</p>
            {["Tarefas distribuídas por cômodo", "Faxina rápida de 15 minutos", "Rotina guiada de 30 dias", "Cardápio e lista de compras juntos"].map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
                <Check size={14} className="shrink-0 text-sage-600" /> {f}
              </div>
            ))}
          </div>
          <PrimaryButton className="w-full max-w-[280px]" onClick={() => navigate("/home", { replace: true })}>
            Começar meu plano
          </PrimaryButton>
        </Screen>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <TopBar title="Diagnóstico" subtitle={`Pergunta ${step + 1} de ${total}`} onBack={() => (step > 0 ? setStep((s) => s - 1) : navigate(-1))} />
      <div className="flex gap-1.5 px-4 pb-2 pt-1">
        {diagnosticQuestions.map((_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-clay-500" : "bg-[var(--surface-soft)]"}`} />
        ))}
      </div>
      <Screen>
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }}>
            <p className="mb-5 font-display text-xl font-bold leading-snug text-[var(--text-primary)]">{question.question}</p>
            <div className="space-y-2.5">
              {question.options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => selectOption(opt.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left text-sm font-semibold transition-colors ${
                    answers[question.id] === opt.id ? "border-clay-500 bg-clay-500/5 text-clay-700" : "border-[var(--border-soft)] text-[var(--text-primary)]"
                  }`}
                >
                  {opt.label}
                  {answers[question.id] === opt.id && <Check size={16} className="shrink-0 text-clay-600" />}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </Screen>
    </div>
  );
}
