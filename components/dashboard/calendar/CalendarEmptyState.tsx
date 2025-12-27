import { CalendarPlus } from "lucide-react"
import { t } from "@/lib/translations"

export default function CalendarEmptyState() {
  return (
    <div className="relative flex flex-col items-center justify-center h-[60vh] text-center px-6 overflow-visible">
      {/* Icon */}
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-500/10 shadow-[0_0_40px_rgba(99,102,241,0.35)]">
        <CalendarPlus className="h-7 w-7 text-indigo-400" />
      </div>

      {/* Heading */}
      <h3 className="text-xl font-semibold text-white">
        {t("dashboard.calendar.emptyState.title")}
      </h3>

      {/* Description */}
      <p className="mt-2 max-w-sm text-sm text-slate-400">
        {t("dashboard.calendar.emptyState.description")}
      </p>

      {/* CTA (UI only) */}
      <button
        className="
          mt-6 inline-flex items-center gap-2
          rounded-lg bg-indigo-600 px-5 py-2.5
          text-sm font-medium text-white
          transition
          hover:bg-indigo-500
          hover:shadow-lg hover:shadow-indigo-500/20
          active:scale-[0.98]
          animate-fade-in hover:cursor-pointer
        "
      >
        + <span className="animate-pulse">{t("dashboard.calendar.emptyState.cta")}</span>
      </button>
    </div>
  )
}
