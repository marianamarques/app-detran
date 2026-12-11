import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  mockBills,
  mockFamily,
  mockMeals,
  mockShopping,
  mockTasks,
  mockUser,
  type Bill,
  type ChoreTask,
  type FamilyMember,
  type MealEntry,
  type ShoppingItem,
} from "../data/mock";

interface PersistedState {
  isAuthenticated: boolean;
  theme: "light" | "dark";
  user: typeof mockUser;
  family: FamilyMember[];
  tasks: ChoreTask[];
  shopping: ShoppingItem[];
  bills: Bill[];
  meals: MealEntry[];
  diagnosticDone: boolean;
  diagnosticAnswers: Record<string, string>;
  routineProgress: number[];
}

const STORAGE_KEY = "rainha-da-casa-state-v1";

function defaultState(): PersistedState {
  return {
    isAuthenticated: false,
    theme: "light",
    user: mockUser,
    family: mockFamily,
    tasks: mockTasks,
    shopping: mockShopping,
    bills: mockBills,
    meals: mockMeals,
    diagnosticDone: false,
    diagnosticAnswers: {},
    routineProgress: [],
  };
}

function loadState(): PersistedState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

interface AppContextValue extends PersistedState {
  login: () => Promise<void>;
  logout: () => void;
  toggleTheme: () => void;
  toggleTask: (id: string) => void;
  addTask: (task: ChoreTask) => void;
  toggleShoppingItem: (id: string) => void;
  addShoppingItem: (item: ShoppingItem) => void;
  payBill: (id: string) => Promise<void>;
  completeDiagnostic: (answers: Record<string, string>) => void;
  toggleRoutineDay: (day: number) => void;
  pendingTasksCount: number;
  pendingBillsTotal: number;
  shoppingTotal: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.theme === "dark");
  }, [state.theme]);

  const login = async () => {
    await new Promise((r) => setTimeout(r, 900));
    setState((s) => ({ ...s, isAuthenticated: true }));
  };

  const logout = () => setState((s) => ({ ...s, isAuthenticated: false }));

  const toggleTheme = () => setState((s) => ({ ...s, theme: s.theme === "light" ? "dark" : "light" }));

  const toggleTask = (id: string) =>
    setState((s) => ({
      ...s,
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, status: t.status === "feita" ? "pendente" : "feita" } : t)),
    }));

  const addTask = (task: ChoreTask) => setState((s) => ({ ...s, tasks: [task, ...s.tasks] }));

  const toggleShoppingItem = (id: string) =>
    setState((s) => ({
      ...s,
      shopping: s.shopping.map((it) => (it.id === id ? { ...it, checked: !it.checked } : it)),
    }));

  const addShoppingItem = (item: ShoppingItem) => setState((s) => ({ ...s, shopping: [item, ...s.shopping] }));

  const payBill = async (id: string) => {
    await new Promise((r) => setTimeout(r, 1200));
    setState((s) => ({ ...s, bills: s.bills.map((b) => (b.id === id ? { ...b, status: "paga" } : b)) }));
  };

  const completeDiagnostic = (answers: Record<string, string>) =>
    setState((s) => ({ ...s, diagnosticDone: true, diagnosticAnswers: answers }));

  const toggleRoutineDay = (day: number) =>
    setState((s) => ({
      ...s,
      routineProgress: s.routineProgress.includes(day)
        ? s.routineProgress.filter((d) => d !== day)
        : [...s.routineProgress, day],
    }));

  const pendingTasksCount = state.tasks.filter((t) => t.status === "pendente").length;
  const pendingBillsTotal = state.bills.filter((b) => b.status !== "paga").reduce((sum, b) => sum + b.value, 0);
  const shoppingTotal = state.shopping.reduce((sum, i) => sum + i.price, 0);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      login,
      logout,
      toggleTheme,
      toggleTask,
      addTask,
      toggleShoppingItem,
      addShoppingItem,
      payBill,
      completeDiagnostic,
      toggleRoutineDay,
      pendingTasksCount,
      pendingBillsTotal,
      shoppingTotal,
    }),
    [state]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
