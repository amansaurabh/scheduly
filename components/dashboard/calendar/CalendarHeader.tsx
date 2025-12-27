"use client"

import { Button } from "@/components/ui/button"
import { usePostComposer } from "@/contexts/PostComposerContext"
import { t } from "@/lib/translations"

export default function CalendarHeader() {
  const { openComposer } = usePostComposer()

  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h1 className="text-xl font-semibold">{t("dashboard.calendar.title")}</h1>
        <p className="text-sm text-slate-400">
          {t("dashboard.calendar.subtitle")}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Button className="px-3 py-1.5 rounded-md text-sm font-medium text-white/80 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition">
          {t("dashboard.calendar.header.today")}
        </Button>
        <Button
          onClick={() => openComposer()}
          className="px-3 py-1.5 rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 transition"
        >
          {t("dashboard.calendar.header.schedulePost")}
        </Button>
      </div>
    </div>
  )
}
