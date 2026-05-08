import { Navigate, Route, Routes } from "react-router-dom";
import { AgendaPage } from "../../features/agenda/components/AgendaPage";
import { DashboardPage } from "../../features/dashboard/components/DashboardPage";

export function AppRouter() {
  return (
    <Routes>

      <Route element={<DashboardPage />} path="/" />
      <Route element={<AgendaPage />} path="/agenda" />
      <Route element={<Navigate replace to="/" />} path="*" />
    </Routes>
  );
}
