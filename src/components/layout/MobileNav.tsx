import { NavLink } from "react-router-dom";
import type { NavItem } from "../../shared/types/dashboard";
import { Icon } from "../../shared/components/Icon";
import { cn } from "../../shared/utils/cn";

type MobileNavProps = {
  items: NavItem[];
};

export function MobileNav({ items }: MobileNavProps) {
  const agendaItem = items.find((item) => item.href === "/agenda");
  const dashboardItem = items.find((item) => item.href === "/");
  const mobileItems: Array<{ label: string; icon: string; href: string }> = [
    { label: agendaItem?.label ?? "Agenda", icon: agendaItem?.icon ?? "calendar_today", href: "/agenda" },
    { label: "Patients", icon: "group", href: "/patients" },
    { label: "Reports", icon: "analytics", href: "/reports" },
    { label: dashboardItem?.label ?? "Profile", icon: "person", href: "/" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full rounded-t-[32px] border-t border-slate-300/10 bg-white/90 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/90 lg:hidden">
      <ul className="flex items-center justify-around">
        {mobileItems.map((item) => (
          <li key={item.label}>
            <NavLink
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center px-4 text-[11px] font-bold transition-colors",
                  isActive
                    ? "rounded-[20px] bg-blue-700/10 px-6 py-2 font-extrabold text-blue-700 dark:text-blue-400"
                    : "text-slate-500/50 hover:text-blue-700",
                )
              }
              to={item.href}
            >
              <Icon className="text-[24px]" name={item.icon} />
              <span className="mt-1">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
