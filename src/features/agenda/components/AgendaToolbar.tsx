import { Icon } from "../../../shared/components/Icon";
import { cn } from "../../../shared/utils/cn";
import type { CalendarView } from "../types/agenda";

const views: Array<{ label: string; value: CalendarView }> = [
  { label: "Day", value: "day" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

type AgendaToolbarProps = {
  activeView: CalendarView;
};

export function AgendaToolbar({ activeView }: AgendaToolbarProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-slate-100 p-4 dark:border-slate-800 lg:flex-row lg:items-center lg:justify-between lg:p-6">
      <div className="flex flex-wrap items-center gap-3 lg:gap-4">
        <button
          className="rounded-lg bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          type="button"
        >
          Today
        </button>
        <div className="flex items-center gap-2">
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-50 dark:hover:bg-slate-800"
            type="button"
          >
            <Icon className="text-slate-600 dark:text-slate-300" name="chevron_left" />
          </button>
          <button
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-50 dark:hover:bg-slate-800"
            type="button"
          >
            <Icon className="text-slate-600 dark:text-slate-300" name="chevron_right" />
          </button>
        </div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white sm:text-lg lg:ml-2 lg:text-xl">Wednesday, Oct 4</h2>
      </div>

      <div className="flex w-full rounded-xl bg-slate-50 p-1 dark:bg-slate-800 sm:w-auto">
        {views.map((view) => (
          <button
            className={cn(
              "flex-1 rounded-lg px-4 py-1.5 text-sm transition-colors sm:flex-none",
              activeView === view.value
                ? "bg-white font-bold text-brand shadow-sm dark:bg-slate-900 dark:text-blue-400"
                : "font-medium text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200",
            )}
            key={view.value}
            type="button"
          >
            {view.label}
          </button>
        ))}
      </div>
    </div>
  );
}
