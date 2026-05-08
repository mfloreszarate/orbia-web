import { Icon } from "../../../shared/components/Icon";
import { cn } from "../../../shared/utils/cn";
import type { Metric, Tone } from "../../../shared/types/dashboard";

const metricToneClasses: Record<Tone, { card: string; iconWrapper: string; icon: string }> = {
  blue: {
    card: "bg-blue-50 dark:bg-slate-900",
    iconWrapper: "bg-blue-100 dark:bg-blue-900/30",
    icon: "text-blue-500 dark:text-blue-400",
  },
  emerald: {
    card: "bg-emerald-50 dark:bg-slate-900",
    iconWrapper: "bg-emerald-100 dark:bg-emerald-900/30",
    icon: "text-emerald-500 dark:text-emerald-400",
  },
  amber: {
    card: "bg-amber-50 dark:bg-slate-900",
    iconWrapper: "bg-amber-100 dark:bg-amber-900/30",
    icon: "text-amber-500 dark:text-amber-400",
  },
  rose: {
    card: "bg-rose-50 dark:bg-slate-900",
    iconWrapper: "bg-rose-100 dark:bg-rose-900/30",
    icon: "text-rose-500 dark:text-rose-400",
  },
  indigo: {
    card: "bg-indigo-50 dark:bg-slate-900",
    iconWrapper: "bg-indigo-100 dark:bg-blue-900/30",
    icon: "text-brand dark:text-blue-400",
  },
};

type MetricCardProps = {
  metric: Metric;
};

export function MetricCard({ metric }: MetricCardProps) {
  const toneClasses = metricToneClasses[metric.tone];
  const isPositive = metric.trend.direction === "up";

  return (
    <article className={cn("app-shadow rounded-2xl p-6 dark:border dark:border-slate-800", toneClasses.card)}>
      <div className="mb-4 flex items-start justify-between">
        <div className={cn("rounded-xl p-3", toneClasses.iconWrapper)}>
          <Icon className={toneClasses.icon} name={metric.icon} />
        </div>
      </div>

      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{metric.label}</p>
      <h3 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">{metric.value}</h3>
      <p
        className={cn(
          "mt-2 flex items-center text-xs font-bold",
          isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400",
        )}
      >
        <Icon className="mr-1 text-sm" name={isPositive ? "arrow_upward" : "arrow_downward"} />
        {metric.trend.value}
        <span className="ml-1 font-normal text-slate-400 dark:text-slate-500">{metric.trend.label}</span>
      </p>
    </article>
  );
}
