import { NavLink } from "react-router-dom";
import { Icon } from "../../shared/components/Icon";
import { cn } from "../../shared/utils/cn";
import type { NavItem, UserProfile } from "../../shared/types/dashboard";

type SidebarProps = {
  items: NavItem[];
  user: UserProfile;
};

export function Sidebar({ items, user }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-full w-sidebar flex-col border-r border-white/70 bg-white/70 text-sm font-medium shadow-[16px_0_40px_rgb(30_64_175/0.06)] backdrop-blur-2xl dark:border-slate-800/80 dark:bg-slate-950/70">
      <div className="px-6 py-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 text-white shadow-lg shadow-blue-600/20">
            <Icon className="text-[24px]" name="medical_services" />
          </div>
          <div>
            <p className="text-xl font-black tracking-tight text-slate-950 dark:text-white">Orbia</p>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-500">Clinic OS</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-4">
        {items.map((item) => (
          <NavLink
            key={item.label}
            className={({ isActive }) =>
              cn(
                "relative flex cursor-pointer items-center overflow-hidden rounded-2xl px-4 py-3 transition-all duration-200 ease-in-out active:scale-95",
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 before:absolute before:inset-y-2 before:left-1 before:w-1 before:rounded-full before:bg-white/80"
                  : "text-slate-500 hover:bg-white/70 hover:text-slate-900 hover:shadow-sm dark:text-slate-400 dark:hover:bg-slate-900/80 dark:hover:text-white",
              )
            }
            to={item.href}
          >
            <Icon className="mr-3" name={item.icon} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="space-y-4 border-t border-white/70 px-4 py-6 dark:border-slate-800">
        <button className="flex w-full items-center justify-center rounded-2xl bg-slate-950 py-3 font-semibold text-white shadow-xl shadow-slate-900/10 transition-all hover:-translate-y-0.5 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500">
          <Icon className="mr-2" name="add" />
          <span>Nuevo turno</span>
        </button>

        <div className="flex items-center space-x-3 rounded-2xl border border-white/80 bg-white/70 px-3 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <img alt={user.name} className="h-11 w-11 rounded-2xl object-cover ring-2 ring-blue-100" src={user.avatarUrl} />
          <div className="overflow-hidden">
            <p className="truncate text-xs font-bold text-slate-900 dark:text-white">{user.name}</p>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{user.specialty}</p>
          </div>
        </div>

        <a
          className="flex items-center rounded-2xl px-4 py-2 text-xs text-slate-500 transition-all hover:bg-white/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
          href="#"
        >
          <Icon className="mr-3 text-sm" name="logout" />
          Logout
        </a>
      </div>
    </aside>
  );
}
