import {
  metrics,
  recentActivities,
  timelineEntries,
  upcomingAppointments,
} from "../data/dashboardData";
import { DayAgenda } from "./DayAgenda";
import { MetricGrid } from "./MetricGrid";
import { RecentActivity } from "./RecentActivity";
import { UpcomingAppointments } from "./UpcomingAppointments";

export function DashboardPage() {
  return (
    <main className="flex flex-col gap-4 p-8">
      <div className="mb-2">
        <h1 className="text-3xl font-bold tracking-[-0.02em] text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Bienvenida de nuevo, Dra. Gomez. Aqui esta el resumen de hoy.
        </p>
      </div>

      <MetricGrid metrics={metrics} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <DayAgenda entries={timelineEntries} />
        <UpcomingAppointments appointments={upcomingAppointments} />
      </div>

      <RecentActivity activities={recentActivities} />
    </main>
  );
}
