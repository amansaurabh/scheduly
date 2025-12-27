"use client"

import PostChip from "@/components/dashboard/calendar/PostChip"
import { usePostComposer } from "@/contexts/PostComposerContext"
import clsx from "clsx"
import { t } from "@/lib/translations"

// TEMP
const TODAY = 5

export default function CalendarCell({ day, isFirstRow = false }: { day: number; isFirstRow?: boolean }) {
  const { openComposer } = usePostComposer()
  const hasPosts = day === 5 || day === 12
  const isToday = day === TODAY

  const handleAddPost = () => {
    // Construct date from current month/year + day
    const now = new Date()
    const date = new Date(now.getFullYear(), now.getMonth(), day)
    openComposer(date)
  }

  return (
    <div
      className={clsx(
        `
        group relative
        min-h-[96px] lg:min-h-[120px]
        p-3 lg:p-2
        rounded-lg
        cursor-pointer
        transition-all
        `,
        isToday
          ? "border border-indigo-500/40 bg-indigo-500/[0.03]"
          : "border border-white/5 bg-[#0B0F19] hover:bg-white/[0.03] lg:hover:scale-[1.01]",
        isFirstRow && "rounded-t-none border-t-0"
      )}
    >
      {/* Today accent */}
      {isToday && (
        <div
          aria-hidden
          className="
            absolute inset-x-0 top-0 h-[2px]
            bg-gradient-to-r
            from-transparent
            via-indigo-400
            to-transparent
            z-10
          "
        />
      )}

      {/* Day row */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">{day}</span>

          {isToday && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300">
              {t("dashboard.calendar.cell.today")}
            </span>
          )}
        </div>

        {/* Desktop add button */}
        <button
          onClick={handleAddPost}
          className="
            hidden lg:flex
            h-6 w-6
            items-center justify-center
            rounded-md
            bg-white/5
            text-white/80
            opacity-0
            transition
            group-hover:opacity-100
            hover:bg-white/10
            hover:cursor-pointer
          "
          title={
            (() => {
              const title = t("dashboard.calendar.cell.schedulePost")
              return typeof title === "string" ? title : "Schedule post"
            })()
          }
        >
          +
        </button>
      </div>

      {/* Posts */}
      <div className="space-y-1">
        {day === 5 && (
          <PostChip platform="instagram" title="Reel post" />
        )}

        {day === 12 && (
          <PostChip platform="linkedin" title="Article" />
        )}
      </div>

      {/* Desktop empty cell hint (non-clickable, hover only) */}
      {!hasPosts && (
        <div
          className="
            hidden lg:flex
            absolute inset-0
            items-center justify-center
            pointer-events-none
            opacity-0
            transition-opacity duration-200
            group-hover:opacity-100
          "
        >
          <div
            className="
              rounded-md
              bg-white/5
              px-3 py-1.5
              text-xs text-slate-300
            "
          >
            + {t("dashboard.calendar.cell.addPost")}
          </div>
        </div>
      )}

      {/* Mobile add CTA */}
      {!hasPosts && (
        <button
          onClick={handleAddPost}
          className="
            mt-2 w-full
            rounded-md
            bg-white/5
            py-1.5
            text-xs text-slate-300
            lg:hidden
          "
        >
          + {t("dashboard.calendar.cell.addPost")}
        </button>
      )}
    </div>
  )
}
