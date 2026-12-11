import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated, diagnosticDone } = useApp();
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!diagnosticDone && location.pathname !== "/diagnostico") return <Navigate to="/diagnostico" replace />;
  return <>{children}</>;
}

export function RedirectIfAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated, diagnosticDone } = useApp();
  if (isAuthenticated) return <Navigate to={diagnosticDone ? "/home" : "/diagnostico"} replace />;
  return <>{children}</>;
}
