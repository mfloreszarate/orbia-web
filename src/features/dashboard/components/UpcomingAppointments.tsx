import type { Appointment } from "../../../shared/types/dashboard";
import { SectionCard } from "./SectionCard";
import { StatusBadge } from "./StatusBadge";

type UpcomingAppointmentsProps = {
  appointments: Appointment[];
};

export function UpcomingAppointments({ appointments }: UpcomingAppointmentsProps) {
  return (
    <SectionCard>
      <h2 className="mb-6 text-2xl font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">Proximos turnos</h2>

      <div className="space-y-6">
        {appointments.map((appointment) => (
          <div className="flex items-center justify-between" key={appointment.id}>
            <div className="flex items-center gap-3">
              <img
                alt={appointment.patientName}
                className="h-10 w-10 rounded-full object-cover"
                src={appointment.avatarUrl}
              />
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{appointment.patientName}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{appointment.timeRange}</p>
              </div>
            </div>
            <StatusBadge status={appointment.status} />
          </div>
        ))}
      </div>

      <button className="mt-8 w-full rounded-xl border border-slate-200 py-3 font-bold text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800" type="button">
        Ver agenda completa
      </button>
    </SectionCard>
  );
}
