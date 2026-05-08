import { Icon } from "../../../shared/components/Icon";
import { cn } from "../../../shared/utils/cn";
import type { TimelineEntry, Tone } from "../../../shared/types/dashboard";
import { SectionCard } from "./SectionCard";

const agendaToneClasses: Record<Tone, { card: string; title: string; subtitle: string; icon: string }> = {
  blue: {
    card: "bg-blue-100 border-blue-500 dark:bg-blue-900/40",
    title: "text-blue-900 dark:text-blue-100",
    subtitle: "text-blue-700 dark:text-blue-300",
    icon: "text-blue-600 dark:text-blue-400",
  },
  emerald: {
    card: "bg-emerald-100 border-emerald-500 dark:bg-emerald-900/40",
    title: "text-emerald-900 dark:text-emerald-100",
    subtitle: "text-emerald-700 dark:text-emerald-300",
    icon: "text-emerald-600 dark:text-emerald-400",
  },
  amber: {
    card: "bg-amber-100 border-amber-500 dark:bg-amber-900/40",
    title: "text-amber-900 dark:text-amber-100",
    subtitle: "text-amber-700 dark:text-amber-300",
    icon: "text-amber-600 dark:text-amber-400",
  },
  rose: {
    card: "bg-rose-100 border-rose-500 dark:bg-rose-900/40",
    title: "text-rose-900 dark:text-rose-100",
    subtitle: "text-rose-700 dark:text-rose-300",
    icon: "text-rose-600 dark:text-rose-400",
  },
  indigo: {
    card: "bg-indigo-100 border-indigo-500 dark:bg-blue-900/40",
    title: "text-indigo-900 dark:text-blue-100",
    subtitle: "text-indigo-700 dark:text-blue-300",
    icon: "text-brand dark:text-blue-400",
  },
};

type DayAgendaProps = {
  entries: TimelineEntry[];
};

export function DayAgenda({ entries }: DayAgendaProps) {
  return (
    <SectionCard className="min-h-[500px] lg:col-span-2">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">Agenda del dia</h2>
        <div className="flex items-center space-x-4">
          <span className="text-xs font-normal text-slate-400">Hoy, 29 de mayo</span>
          <div className="flex space-x-1">
            <Icon className="cursor-pointer text-sm text-slate-400 hover:text-slate-900 dark:text-slate-500 dark:hover:text-white" name="chevron_left" />
            <Icon className="cursor-pointer text-sm text-slate-400 hover:text-slate-900 dark:text-slate-500 dark:hover:text-white" name="chevron_right" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {entries.map((entry) => (
          <div className="flex" key={entry.id}>
            <div className="w-20 pt-1 text-xs font-semibold uppercase tracking-[0.05em] text-slate-400 dark:text-slate-500">
              {entry.time}
            </div>
            <div
              className={cn(
                "flex-1 border-t border-slate-100 py-4 dark:border-slate-800",
                entry.type === "empty" && "opacity-50",
              )}
            >
              {entry.type === "appointment" && <AgendaAppointment entry={entry} />}
              {entry.type === "empty" && <p className="text-xs italic text-slate-400 dark:text-slate-500">{entry.label}</p>}
              {entry.type === "break" && (
                <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-600">
                  {entry.label}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function AgendaAppointment({ entry }: { entry: Extract<TimelineEntry, { type: "appointment" }> }) {
  const toneClasses = agendaToneClasses[entry.tone];

  return (
    <div className={cn("app-shadow flex items-center justify-between rounded-lg border-l-4 p-3", toneClasses.card)}>
      <div>
        <p className={cn("text-sm font-bold", toneClasses.title)}>{entry.patientName}</p>
        <p className={cn("text-xs", toneClasses.subtitle)}>{entry.service}</p>
      </div>
      <Icon className={toneClasses.icon} name={entry.icon} />
    </div>
  );
}
