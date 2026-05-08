import { Icon } from "../../../shared/components/Icon";

export function DesktopCalendarPanel() {
  return (
    <aside className="flex w-full flex-col gap-6 xl:w-[380px]">
      <section className="rounded-[32px] border border-white/80 bg-white/75 p-6 shadow-xl shadow-blue-950/5 backdrop-blur">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-500">Calendar</p>
            <h3 className="text-lg font-black text-slate-950">October 2023</h3>
          </div>
          <div className="flex gap-2">
            <button className="rounded-xl border border-slate-100 bg-white p-2 text-slate-500 shadow-sm transition-all hover:bg-slate-50" type="button">
              <Icon className="text-lg" name="chevron_left" />
            </button>
            <button className="rounded-xl border border-slate-100 bg-white p-2 text-slate-500 shadow-sm transition-all hover:bg-slate-50" type="button">
              <Icon className="text-lg" name="chevron_right" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-y-4 text-center">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400" key={day}>
              {day}
            </span>
          ))}
          {["24", "25", "26", "27", "28", "29", "30"].map((day) => (
            <span className="py-2 text-xs text-slate-300" key={`p-${day}`}>
              {day}
            </span>
          ))}
          {["1", "2", "3", "4", "5", "6", "7"].map((day) => (
            <span className="cursor-pointer rounded-2xl py-2 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700" key={day}>
              {day}
            </span>
          ))}
          <span className="cursor-pointer rounded-2xl bg-slate-950 py-2 text-xs font-black text-white shadow-lg shadow-slate-950/20 ring-4 ring-blue-500/10">24</span>
        </div>
      </section>
      {/*
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-[24px] border border-slate-100 border-l-4 border-l-blue-700 bg-white p-5 shadow-[0px_4px_20px_rgba(0,0,0,0.04)]">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Total Views</p>
          <h4 className="text-2xl text-slate-900">48</h4>
          <div className="mt-2 flex items-center text-[10px] font-bold text-green-600">
            <Icon className="mr-1 text-sm" name="trending_up" />
            +12%
          </div>
        </div>
        <div className="rounded-[24px] border border-slate-100 border-l-4 border-l-amber-500 bg-white p-5 shadow-[0px_4px_20px_rgba(0,0,0,0.04)]">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">Pending</p>
          <h4 className="text-2xl text-slate-900">12</h4>
          <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">Stable</div>
        </div>
      </div> */}

      {/* <div className="group relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-[32px] bg-slate-900 p-6">
        <img
          alt="Medical Office Background"
          className="absolute inset-0 h-full w-full object-cover opacity-40 grayscale mix-blend-overlay transition-transform duration-700 group-hover:scale-110"
          src="https://lh3.googleusercontent.com/aida/ADBb0uj6r_PsnN-WbZfRTK3SI3EgNmf7fe4K6iCeNjCNTUDNcOwEEBI8ddz0D5enp49WESbuIrW-5PkimREBQ6YP6W5eNF-Ox9gyRDJog6MGMQ7_dmanZmUaAk11j8dWHKkeBzt-hIY4w-JcsZ7Wsi70yEUuz_RVa8Yso9qzrNoosXVhgdoUsW8bscp5FiOfsEm9OMxyobI3wvIuNhLdQxB8dmsisE9MbghD1ca4h77X_56q3V89KVrowuRuwz_V5apnANKLRQqJw0sUmg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        <div className="relative z-10">
          <h3 className="mb-2 text-xl font-bold leading-tight text-white">
            Patient Overview:
            <br />
            Marcus Thorne
          </h3>
          <p className="mb-4 text-xs text-slate-300">
            View complete medical history and recent lab results for the ongoing session.
          </p>
          <button className="w-full rounded-2xl border border-white/20 bg-white/10 py-3.5 text-xs font-bold text-white backdrop-blur-md transition-all active:scale-95 hover:bg-white/20" type="button">
            View Full Profile
          </button>
        </div>
      </div> */}
    </aside>
  );
}
