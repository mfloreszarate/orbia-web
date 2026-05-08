import { Icon } from "../../shared/components/Icon";

type TopBarProps = {
  isDarkMode: boolean;
  onToggleTheme: () => void;
};

export function TopBar({ isDarkMode, onToggleTheme }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-white/60 bg-white/45 px-4 text-base backdrop-blur-2xl dark:border-slate-800/80 dark:bg-slate-950/45 lg:px-8">
      <div className="app-surface flex w-full max-w-md items-center rounded-2xl px-4 py-3">
        <Icon className="mr-2 text-slate-400" name="search" />
        <input
          className="w-full border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-0 dark:text-white"
          placeholder="Buscar pacientes, turnos..."
          type="text"
        />
      </div>

      <div className="ml-3 flex items-center space-x-1 lg:ml-0 lg:space-x-4">
        <button className="hidden rounded-2xl border border-white/70 bg-white/55 p-2.5 shadow-sm transition-colors duration-150 hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:hover:bg-slate-800 md:inline-flex" type="button">
          <Icon className="text-slate-600 dark:text-slate-300" name="notifications" />
        </button>
        <button className="hidden rounded-2xl border border-white/70 bg-white/55 p-2.5 shadow-sm transition-colors duration-150 hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:hover:bg-slate-800 md:inline-flex" type="button">
          <Icon className="text-slate-600 dark:text-slate-300" name="calendar_month" />
        </button>
        <button
          aria-label={isDarkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          className="rounded-2xl border border-white/70 bg-white/55 p-2.5 shadow-sm transition-colors duration-150 hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:hover:bg-slate-800"
          onClick={onToggleTheme}
          type="button"
        >
          <Icon className="text-slate-600 dark:text-slate-300" name={isDarkMode ? "light_mode" : "dark_mode"} />
        </button>
        <button className="hidden rounded-2xl border border-white/70 bg-white/55 p-2.5 shadow-sm transition-colors duration-150 hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:hover:bg-slate-800 md:inline-flex" type="button">
          <Icon className="text-slate-600 dark:text-slate-300" name="account_circle" />
        </button>
      </div>
    </header>
  );
}
