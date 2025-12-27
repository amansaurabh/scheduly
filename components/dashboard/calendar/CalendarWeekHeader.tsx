import { t } from "@/lib/translations"

const WEEK_DAYS = [
  "dashboard.calendar.weekDays.mon",
  "dashboard.calendar.weekDays.tue",
  "dashboard.calendar.weekDays.wed",
  "dashboard.calendar.weekDays.thu",
  "dashboard.calendar.weekDays.fri",
  "dashboard.calendar.weekDays.sat",
  "dashboard.calendar.weekDays.sun",
]

export default function CalendarWeekHeader() {
  return (
    <div className="sticky top-16 z-20 hidden lg:grid grid-cols-7 items-center h-10 border-b border-white/10 bg-[#0B0F19]/95 backdrop-blur">
      {WEEK_DAYS.map((dayKey) => (
        <div
          key={dayKey}
          className="text-center text-xs font-medium uppercase tracking-wider text-slate-400"
        >
          {t(dayKey)}
        </div>
      ))}
    </div>
  )
}
