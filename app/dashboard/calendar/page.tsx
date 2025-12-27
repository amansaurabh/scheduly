import CalendarHeader from "@/components/dashboard/calendar/CalendarHeader"
import CalendarGrid from "@/components/dashboard/calendar/CalendarGrid"
import CalendarEmptyState from "@/components/dashboard/calendar/CalendarEmptyState"
import CalendarWeekHeader from "@/components/dashboard/calendar/CalendarWeekHeader"
import { CalendarMonthSwitcher } from "@/components/dashboard/calendar/CalendarMonthSwitcher"

export default function CalendarPage() {
  const hasPosts = true

  if (!hasPosts) {
    return <CalendarEmptyState />
  }

  return (
    <div className="relative flex flex-col gap-0">
      <CalendarHeader />
      <div className="flex flex-col gap-0">
        <CalendarMonthSwitcher />
        <CalendarWeekHeader />
        <CalendarGrid />
      </div>
    </div>
  )
}
