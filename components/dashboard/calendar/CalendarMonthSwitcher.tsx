export function CalendarMonthSwitcher() {
    return (
      <div
        className="
          lg:sticky lg:top-0 lg:z-30
          flex items-center justify-between
          h-16
          px-6
          bg-[#0B0F19]/95
          backdrop-blur
        "
      >
        <div>
          <h2 className="text-xl font-semibold text-white">
            December 2025
          </h2>
          <p className="text-sm text-slate-400">
            Plan and visualize your content
          </p>
        </div>
  
        <div className="flex items-center gap-2">
          <button
            className="
              rounded-md px-3 py-1.5
              text-sm
              bg-white/5 text-slate-300
              hover:bg-white/10
              transition
            "
          >
            ←
          </button>
  
          <button
            className="
              rounded-md px-3 py-1.5
              text-sm
              bg-white/5 text-slate-300
              hover:bg-white/10
              transition
            "
          >
            →
          </button>
        </div>
      </div>
    )
  }
  