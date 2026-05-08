import { Icon } from "../../../shared/components/Icon";
import { cn } from "../../../shared/utils/cn";
import { desktopTimelineAppointments } from "../data/agendaData";
import { DesktopCalendarPanel } from "./DesktopCalendarPanel";
import { DayCalendar } from "./DayCalendar";

const desktopToneClasses: Record<string, { border: string; dot: string; glow: string; badge: string; avatar: string }> = {
  blue: {
    border: "border-l-blue-600",
    dot: "bg-blue-600 ring-blue-100",
    glow: "from-blue-50/90 to-white",
    badge: "bg-blue-100 text-blue-700",
    avatar: "bg-blue-600 text-white",
  },
  green: {
    border: "border-l-emerald-500",
    dot: "bg-emerald-500 ring-emerald-100",
    glow: "from-emerald-50/80 to-white",
    badge: "bg-emerald-100 text-emerald-700",
    avatar: "bg-emerald-500 text-white",
  },
  amber: {
    border: "border-l-amber-500",
    dot: "bg-amber-500 ring-amber-100",
    glow: "from-amber-50/80 to-white",
    badge: "bg-amber-100 text-amber-700",
    avatar: "bg-amber-500 text-white",
  },
  rose: {
    border: "border-l-rose-500",
    dot: "bg-rose-500 ring-rose-100",
    glow: "from-rose-50/80 to-white",
    badge: "bg-rose-100 text-rose-700",
    avatar: "bg-rose-500 text-white",
  },
  slate: {
    border: "border-l-slate-300",
    dot: "bg-slate-300 ring-white",
    glow: "from-slate-50 to-white",
    badge: "bg-slate-100 text-slate-500",
    avatar: "bg-slate-500 text-white",
  },
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

function getStatusLabel(status: string) {
  if (status === "in-progress") return "In Progress";
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function AgendaPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 lg:hidden">
        <header className="fixed top-0 z-50 flex h-16 w-full items-center justify-between border-b border-slate-300/20 bg-white/70 px-5 backdrop-blur-md dark:bg-gray-900/70">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 overflow-hidden rounded-full border-2 border-blue-700/20 p-0.5">
              <img
                alt="Clinician Portrait"
                className="h-full w-full rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD59dyTOGvQS1vg-8KfzMdA7m4nsPdmcmjuQMuJ5dN5tUzA_eMVWqIhp146BZl2rpqDitfik2HIiBFzmGjft18cpZ4qMO7Hz-qd_aCkIa03jGvgb6C8NvyJCByzUEjmtuv91AUL0Gpav7i_KbIxpZbBJhWi2N_F4jIsn5bHU4GiEHOQiSJSSlJ7q-TvGQxYbSXWAIABmWNoBW38bVucaX8ZwVzO3XdSd7G7gQGrIvymRfTB7z7giSl4IjAvECZEMaimOkhWmPurpWU"
              />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Agenda</h1>
          </div>
          <button className="rounded-full p-2 text-slate-500 transition-all duration-200 hover:bg-slate-200 active:scale-90" type="button">
            <Icon name="search" />
          </button>
        </header>

        <nav className="sticky top-16 z-40 mt-16 flex items-center justify-between border-b border-slate-300/10 bg-slate-50/80 px-5 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500/70">Wednesday, Oct 4</span>
            <span className="-mt-1 text-2xl font-bold text-blue-700 dark:text-blue-400">Today</span>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-slate-200/50 p-1.5 shadow-inner dark:bg-slate-800">
            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:bg-slate-700 dark:text-slate-200" type="button">
              <Icon className="text-[20px]" name="chevron_left" />
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-white dark:text-slate-200 dark:hover:bg-slate-700" type="button">
              <Icon className="text-[20px]" name="chevron_right" />
            </button>
          </div>
        </nav>

        <DayCalendar />

        <button
          className="fixed bottom-[100px] right-6 z-50 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-700 text-white shadow-[0_12px_24px_-8px_rgba(0,88,189,0.5)] transition-all active:scale-90 active:shadow-md"
          title="New Appointment"
          type="button"
        >
          <Icon className="text-3xl font-bold" name="add" />
        </button>
      </div>

      <div className="hidden min-h-screen lg:flex">
        <aside className="fixed left-0 z-40 flex h-screen w-64 flex-col gap-5 overflow-hidden border-r border-white/70 bg-white/70 px-4 py-6 text-slate-950 shadow-[16px_0_40px_rgb(15_23_42/0.05)] backdrop-blur-2xl">
          <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-emerald-200/60 blur-3xl" />
          <div className="relative mb-5 px-2">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20">
              <Icon name="local_hospital" />
            </div>
            <h1 className="text-xl font-black tracking-tight">St. Mary's Clinic</h1>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-emerald-700/70">Central Hub</p>
          </div>
          <nav className="relative flex flex-1 flex-col gap-1">
            {[
              ["grid_view", "Overview", false],
              ["calendar_today", "Appointments", true],
              ["folder_shared", "Medical Records", false],
              ["groups", "Staff Directory", false],
              ["inventory_2", "Inventory", false],
              ["payments", "Billing", false],
            ].map((item) => {
              const [icon, label, active] = item as [string, string, boolean];

              return (
                <a
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-[13px] font-semibold transition-all duration-150 active:scale-95",
                    active
                      ? "bg-emerald-50 text-emerald-700 shadow-sm ring-1 ring-emerald-100"
                      : "text-slate-500 hover:bg-white/80 hover:text-slate-950 hover:shadow-sm",
                  )}
                  href="#"
                  key={label}
                >
                  <span className="material-symbols-outlined text-xl">{icon}</span>
                  <span>{label}</span>
                </a>
              );
            })}
          </nav>
          <div className="relative mt-auto rounded-[28px] border border-white/80 bg-white/70 p-4 shadow-sm backdrop-blur">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-emerald-700/70">Today's load</p>
            <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-200/70">
              <div className="h-full w-2/3 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl font-black">12</p>
                <p className="text-xs text-slate-500">patients booked</p>
              </div>
              <Icon className="text-emerald-500" name="monitoring" />
            </div>
          </div>
        </aside>

        <main className="app-background relative ml-64 min-h-screen flex-1">
          <header className="sticky top-0 z-50 flex h-20 w-full items-center justify-between border-b border-white/70 bg-white/55 px-8 backdrop-blur-2xl">
            <div className="flex items-center gap-8">
              <span className="text-xl font-black tracking-tight text-slate-950">HealthSync Pro</span>
              <nav className="hidden rounded-full border border-white/80 bg-white/60 p-1 shadow-sm md:flex">
                {["Dashboard", "Patients", "Schedule", "Analytics"].map((item) => (
                  <a
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-bold transition-colors",
                      item === "Patients" ? "bg-slate-950 text-white" : "text-slate-500 hover:text-slate-950",
                    )}
                    href="#"
                    key={item}
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <div className="mr-2 flex items-center gap-2">
                <button className="rounded-2xl border border-white/80 bg-white/65 p-2.5 text-slate-500 shadow-sm hover:bg-white" type="button"><Icon name="notifications" /></button>
                <button className="rounded-2xl border border-white/80 bg-white/65 p-2.5 text-slate-500 shadow-sm hover:bg-white" type="button"><Icon name="settings" /></button>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/65 py-2 pl-4 pr-2 shadow-sm">
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">Dr. Julian Smith</p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Cardiologist</p>
                </div>
                <img
                  alt="Dr. Julian Smith"
                  className="h-10 w-10 rounded-2xl border-2 border-white object-cover shadow-sm"
                  src="https://lh3.googleusercontent.com/aida/ADBb0uhyn0EAUY8NjDcc1VwdP8FmY3rM6MY_EkSTh3yDoQ3VPBn9Iw2UqTKK_1RKbJ84UwnmwztTZ_46uh901Cj7ncUj3nqWUhxLwBUQf-rnrSmG-0Zsq9JdiQ6esKrDUWbEimAbc6-OlIah00zedbME0CKRnn-f25G9ePcDFgKkJV400qBvV8hZRxKFc9FlMCSdugRW9ywK-5vUUVMvsEJmbnDkgXpIjJO4T7MGnY4RL371x5jOlY9ss4m4NM-3TYshQCOFzMg6sWEuRw"
                />
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl p-8">
            <div className="mb-8 overflow-hidden rounded-[36px] border border-white/80 bg-white/70 p-7 text-slate-950 shadow-xl shadow-blue-950/5 backdrop-blur">
              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="pointer-events-none absolute -right-10 -top-24 h-56 w-56 rounded-full bg-emerald-200/70 blur-3xl" />
                <div className="relative">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-emerald-700/70">Wednesday, Oct 4</p>
                  <h2 className="mb-2 text-4xl font-black tracking-tight">Clinic Schedule</h2>
                  <p className="max-w-xl text-sm leading-6 text-slate-500">Manage today's appointments with status, availability, and patient context in one focused view.</p>
                </div>
                <div className="relative flex items-center gap-3">
                  <button className="rounded-2xl border border-slate-200/80 bg-white/80 p-3 text-slate-500 shadow-sm backdrop-blur transition-all hover:bg-white hover:text-slate-950 active:scale-95" type="button">
                    <Icon name="chevron_left" />
                  </button>
                  <div className="rounded-2xl border border-slate-200/80 bg-white/80 px-5 py-3 text-center shadow-sm backdrop-blur">
                    <p className="text-sm font-bold">Today</p>
                    <p className="text-[10px] uppercase tracking-widest text-emerald-600">Live schedule</p>
                  </div>
                  <button className="rounded-2xl border border-slate-200/80 bg-white/80 p-3 text-slate-500 shadow-sm backdrop-blur transition-all hover:bg-white hover:text-slate-950 active:scale-95" type="button">
                    <Icon name="chevron_right" />
                  </button>
                  <button className="ml-2 flex items-center gap-2 rounded-2xl bg-emerald-400 px-6 py-3 font-bold text-slate-950 shadow-xl shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-300 active:scale-95" type="button">
                    <Icon name="add" />
                    <span>Nuevo turno</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <section className="relative space-y-5 lg:col-span-8">
                <div className="absolute bottom-6 left-[84px] top-6 w-[2px] bg-gradient-to-b from-blue-500 via-slate-300 to-transparent" />
                {desktopTimelineAppointments.map((item) => {
                  const tone = desktopToneClasses[item.tone];

                  return (
                    <article className="group relative flex items-start gap-6" key={item.id}>
                      <div className="w-12 pt-6 text-right">
                        <span className={cn("text-sm font-black", item.status === "in-progress" ? "text-blue-600" : "text-slate-500")}>{item.time}</span>
                      </div>
                      <div className={cn("z-10 mt-7 h-3.5 w-3.5 rounded-full ring-4", tone.dot)} />
                      {item.status === "break" ? (
                        <div className="app-surface flex-1 rounded-[28px] border-dashed p-5">
                          <div className="flex items-center justify-center py-3 text-slate-500">
                            <Icon className="mr-2" name="coffee" />
                            <span className="text-sm font-bold">Lunch Break</span>
                          </div>
                        </div>
                      ) : (
                        <div className={cn("flex-1 rounded-[28px] border-l-4 bg-gradient-to-br p-5 transition-all group-hover:-translate-y-0.5 group-hover:shadow-xl", tone.border, tone.glow)}>
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-4">
                              <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black shadow-lg", tone.avatar)}>
                                {getInitials(item.patientName)}
                              </div>
                              <div>
                                <h3 className="text-lg font-black text-slate-950">{item.patientName}</h3>
                                <p className="text-sm font-medium text-slate-500">{item.service}</p>
                              </div>
                            </div>
                            <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest", tone.badge)}>
                              {item.status === "in-progress" && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-600" />}
                              {getStatusLabel(item.status)}
                            </span>
                          </div>
                          {item.id === "elena" && (
                            <div className="mt-5 flex gap-3 border-t border-slate-200/70 pt-4">
                              <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500" type="button">View History</button>
                              <button className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-500 hover:bg-white hover:text-slate-900" type="button">Patient Details</button>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </section>

              <aside className="space-y-6 lg:col-span-4">
                <div className="flex flex-col gap-4">
                  <DesktopCalendarPanel />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-[28px] bg-blue-600 p-5 text-white shadow-xl shadow-blue-600/20">
                      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                        <Icon name="groups" />
                      </div>
                      <p className="text-3xl font-black">12</p>
                      <p className="text-xs font-bold uppercase tracking-widest text-blue-100">Total Patients</p>
                    </div>
                    <div className="rounded-[28px] border border-emerald-100 bg-white/80 p-5 shadow-xl shadow-emerald-950/5 backdrop-blur">
                      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                        <Icon name="task_alt" />
                      </div>
                      <p className="text-3xl font-black text-slate-950">4</p>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Completed</p>
                    </div>
                  </div>
                  <div className="rounded-[28px] border border-white/80 bg-white/70 p-5 shadow-xl shadow-blue-950/5 backdrop-blur">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Next patient</p>
                        <h3 className="mt-1 text-xl font-black text-slate-950">Elena Rodriguez</h3>
                      </div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                        <Icon name="favorite" />
                      </div>
                    </div>
                    <p className="text-sm leading-6 text-slate-500">General cardiology follow-up. Confirm latest notes and medication changes before check-in.</p>
                    <button className="mt-5 w-full rounded-2xl border border-blue-200 bg-blue-50 py-3 text-sm font-black text-blue-700 transition-colors hover:bg-blue-600 hover:text-white" type="button">
                      Open patient summary
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
