import { cn } from "../../../shared/utils/cn";
import type { AppointmentStatus } from "../../../shared/types/dashboard";

const statusConfig: Record<AppointmentStatus, { label: string; className: string; dotClassName: string }> = {
  confirmed: {
    label: "Confirmado",
    className: "bg-emerald-100 text-emerald-700 dark:border dark:border-emerald-800/50 dark:bg-emerald-900/40 dark:text-emerald-400",
    dotClassName: "bg-emerald-500",
  },
  pending: {
    label: "Pendiente",
    className: "bg-amber-100 text-amber-700 dark:border dark:border-amber-800/50 dark:bg-amber-900/40 dark:text-amber-400",
    dotClassName: "bg-amber-500",
  },
  cancelled: {
    label: "Cancelado",
    className: "bg-rose-100 text-rose-700 dark:border dark:border-rose-800/50 dark:bg-rose-900/40 dark:text-rose-400",
    dotClassName: "bg-rose-500",
  },
};

type StatusBadgeProps = {
  status: AppointmentStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span className={cn("flex items-center rounded-full px-3 py-1 text-[10px] font-bold", config.className)}>
      <span className={cn("mr-1.5 h-1.5 w-1.5 rounded-full", config.dotClassName)} />
      {config.label}
    </span>
  );
}
