import { Icon } from "../../../shared/components/Icon";
import { cn } from "../../../shared/utils/cn";
import type { Activity, Tone } from "../../../shared/types/dashboard";
import { SectionCard } from "./SectionCard";

const activityToneClasses: Record<Tone, { wrapper: string; icon: string; highlight: string }> = {
  blue: {
    wrapper: "bg-blue-100 dark:bg-blue-900/30",
    icon: "text-blue-600 dark:text-blue-400",
    highlight: "text-blue-600 dark:text-blue-400",
  },
  emerald: {
    wrapper: "bg-emerald-100 dark:bg-emerald-900/30",
    icon: "text-emerald-600 dark:text-emerald-400",
    highlight: "text-emerald-600 dark:text-emerald-400",
  },
  amber: {
    wrapper: "bg-amber-100 dark:bg-amber-900/30",
    icon: "text-amber-600 dark:text-amber-400",
    highlight: "text-amber-600 dark:text-amber-400",
  },
  rose: {
    wrapper: "bg-rose-100 dark:bg-rose-900/30",
    icon: "text-rose-600 dark:text-rose-400",
    highlight: "text-rose-600 dark:text-rose-400",
  },
  indigo: {
    wrapper: "bg-indigo-100 dark:bg-blue-900/30",
    icon: "text-brand dark:text-blue-400",
    highlight: "text-brand dark:text-blue-400",
  },
};

type RecentActivityProps = {
  activities: Activity[];
};

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <SectionCard>
      <h2 className="mb-6 text-2xl font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">Actividad reciente</h2>

      <div className="space-y-4">
        {activities.map((activity) => {
          const toneClasses = activityToneClasses[activity.tone];

          return (
            <article
              className="flex items-center rounded-xl border border-slate-50 p-4 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
              key={activity.id}
            >
              <div className={cn("mr-4 flex h-10 w-10 items-center justify-center rounded-full", toneClasses.wrapper)}>
                <Icon className={toneClasses.icon} name={activity.icon} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900 dark:text-slate-200">
                  {activity.text} <span className={toneClasses.highlight}>{activity.highlight}</span>
                </p>
                <p className="text-xs text-slate-500">{activity.metadata}</p>
              </div>
              <Icon className="text-slate-300 dark:text-slate-600" name="chevron_right" />
            </article>
          );
        })}
      </div>
    </SectionCard>
  );
}
