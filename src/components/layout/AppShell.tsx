import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { currentUser, navItems } from "../../features/dashboard/data/dashboardData";
import { MobileNav } from "./MobileNav";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

type AppShellProps = {
  children: ReactNode;
  isDarkMode: boolean;
  onToggleTheme: () => void;
};

export function AppShell({ children, isDarkMode, onToggleTheme }: AppShellProps) {
  const { pathname } = useLocation();
  const isAgendaRoute = pathname.startsWith("/agenda");

  return (
    <div className="app-background min-h-screen text-slate-900 dark:text-white">
      <div className="hidden lg:block">
        {!isAgendaRoute && <Sidebar items={navItems} user={currentUser} />}
      </div>
      <div className={isAgendaRoute ? "flex min-h-screen flex-1 flex-col" : "flex min-h-screen flex-1 flex-col lg:ml-sidebar"}>
        {!isAgendaRoute && <TopBar isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} />}
        <div className="pb-20 lg:pb-0">{children}</div>
      </div>
      <MobileNav items={navItems} />
    </div>
  );
}
