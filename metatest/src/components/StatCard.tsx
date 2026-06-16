import { clsx } from "clsx";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: { value: string; positive: boolean };
  accent?: boolean;
  className?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  accent,
  className,
}: StatCardProps) {
  return (
    <div
      className={clsx(
        "rounded-xl p-5 flex flex-col gap-3",
        accent
          ? "bg-[#111111] text-white"
          : "bg-white border border-gray-200",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className={clsx("text-sm font-medium", accent ? "text-white/60" : "text-gray-500")}>
            {title}
          </p>
          <p className={clsx("text-3xl font-bold mt-1", accent ? "text-[#F5C400]" : "text-[#111111]")}>
            {value}
          </p>
          {subtitle && (
            <p className={clsx("text-xs mt-1", accent ? "text-white/40" : "text-gray-400")}>
              {subtitle}
            </p>
          )}
        </div>
        {icon && (
          <div
            className={clsx(
              "w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0",
              accent ? "bg-white/10" : "bg-[#F5C400]/15"
            )}
          >
            <span className={accent ? "text-[#F5C400]" : "text-[#D4A900]"}>{icon}</span>
          </div>
        )}
      </div>

      {trend && (
        <div className="flex items-center gap-1.5">
          <span
            className={clsx(
              "text-xs font-medium px-2 py-0.5 rounded-full",
              trend.positive
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-600"
            )}
          >
            {trend.positive ? "↑" : "↓"} {trend.value}
          </span>
          <span className={clsx("text-xs", accent ? "text-white/40" : "text-gray-400")}>
            نسبت به هفته قبل
          </span>
        </div>
      )}
    </div>
  );
}
