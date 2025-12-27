import CalendarCell from "@/components/dashboard/calendar/CalendarCell"

const days = Array.from({ length: 30 }, (_, i) => i + 1)

export default function CalendarGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-7 gap-px rounded-xl overflow-hidden bg-white/10 auto-rows-[minmax(120px,1fr)]">
      {days.map((day, idx) => (
        <CalendarCell key={day} day={day} isFirstRow={idx < 7} />
      ))}
    </div>
  )
}
