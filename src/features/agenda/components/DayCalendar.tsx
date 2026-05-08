import { calendarAppointments, calendarHours, currentTimeIndicator } from "../data/agendaData";

export function DayCalendar() {
  return (
    <main className="relative flex-1 overflow-y-auto px-5 pb-32 pt-4">
      <div className="relative min-h-[1000px]">
        <div className="pointer-events-none absolute z-20 flex w-full items-center" style={{ top: currentTimeIndicator.top }}>
          <div className="mr-2 rounded-full bg-slate-50 px-1 text-center text-[10px] font-extrabold text-red-700 shadow-sm dark:bg-slate-900">
            {currentTimeIndicator.label}
          </div>
          <div className="relative h-[2px] flex-1 bg-red-700/30">
            <div className="absolute -left-1 -top-[4px] h-2.5 w-2.5 rounded-full bg-red-700 ring-4 ring-red-700/20 ring-offset-2 ring-offset-slate-50 dark:ring-offset-slate-950" />
            <div className="absolute right-0 h-[2px] w-full bg-gradient-to-r from-red-700 to-transparent" />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {calendarHours.map((hour) => (
            <div className="flex gap-4" key={hour}>
              <span className="w-10 shrink-0 pt-3 text-right text-[10px] font-bold uppercase tracking-wider text-slate-500/60">{hour}</span>
              <div className="flex flex-1 flex-col gap-2">
                {calendarAppointments
                  .filter((appointment) => appointment.hour === hour)
                  .map((appointment) => (
                    <article
                      className={[
                        "appointment-card rounded-2xl border-l-4 p-3 shadow-sm transition-all duration-200 active:scale-[0.98]",
                        appointment.tone === "primary" && "border-blue-700 bg-gradient-to-br from-blue-200/80 to-blue-200",
                        appointment.tone === "secondary" && "border-cyan-700 bg-gradient-to-br from-cyan-200/80 to-cyan-200",
                        appointment.tone === "error" && "border-red-700 bg-gradient-to-br from-red-200/80 to-red-200",
                        appointment.tone === "neutral" && "border-slate-500/30 border bg-slate-50 dark:bg-slate-800/70",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      key={appointment.id}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-[15px] font-extrabold leading-tight text-slate-800 dark:text-slate-100">{appointment.patientName}</h3>
                          <p className="mt-0.5 text-[11px] font-medium text-slate-600/80 dark:text-slate-300">
                            {appointment.service} • {appointment.timeRange}
                          </p>
                        </div>
                        {appointment.status === "confirmed" && <span className="material-symbols-outlined text-[20px] text-blue-700">check_circle</span>}
                        {appointment.status === "urgent" && <span className="material-symbols-outlined text-[20px] text-red-700">warning</span>}
                        {(appointment.status === "active" || appointment.status === "pending") && (
                          <span className="rounded-full bg-cyan-700/20 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-tight text-cyan-700">
                            {appointment.status === "active" && <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-700 align-middle" />}
                            {appointment.status === "active" ? "Active" : "Pending"}
                          </span>
                        )}
                      </div>
                    </article>
                  ))}
                {hour === "17:00" && (
                  <button
                    className="group mt-2 flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300/40 p-3 text-sm font-bold text-slate-500 transition-all hover:border-blue-700/40 hover:bg-slate-100/50 dark:hover:bg-slate-800"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px] transition-transform group-hover:scale-110">add_circle</span>
                    Available Slot
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
