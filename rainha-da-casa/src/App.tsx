import { HashRouter, Route, Routes, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import PhoneShell from "./components/PhoneShell";
import { MainLayout, PlainLayout } from "./components/Layouts";
import { RequireAuth, RedirectIfAuth } from "./components/Guards";

import Boot from "./pages/Boot";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Diagnostico from "./pages/Diagnostico";
import Home from "./pages/Home";
import Tarefas from "./pages/Tarefas";
import Compras from "./pages/Compras";
import Financeiro from "./pages/Financeiro";
import Cardapio from "./pages/Cardapio";
import Familia from "./pages/Familia";
import Perfil from "./pages/Perfil";
import FaxinaRapida from "./pages/FaxinaRapida";
import Rotina30Dias from "./pages/Rotina30Dias";

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <PhoneShell>
          <Routes>
            <Route path="/" element={<Boot />} />
            <Route path="/splash" element={<Splash />} />
            <Route
              path="/login"
              element={
                <RedirectIfAuth>
                  <Login />
                </RedirectIfAuth>
              }
            />

            <Route
              element={
                <RequireAuth>
                  <MainLayout />
                </RequireAuth>
              }
            >
              <Route path="/home" element={<Home />} />
              <Route path="/tarefas" element={<Tarefas />} />
              <Route path="/compras" element={<Compras />} />
              <Route path="/financeiro" element={<Financeiro />} />
              <Route path="/perfil" element={<Perfil />} />
            </Route>

            <Route
              element={
                <RequireAuth>
                  <PlainLayout />
                </RequireAuth>
              }
            >
              <Route path="/cardapio" element={<Cardapio />} />
              <Route path="/familia" element={<Familia />} />
              <Route path="/diagnostico" element={<Diagnostico />} />
              <Route path="/faxina-rapida" element={<FaxinaRapida />} />
              <Route path="/rotina-30-dias" element={<Rotina30Dias />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PhoneShell>
      </HashRouter>
    </AppProvider>
  );
}
