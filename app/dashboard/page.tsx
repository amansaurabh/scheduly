import { t } from "@/lib/translations"

export default function OverviewPage() {
  const stats = [
    { labelKey: "dashboard.overview.stats.scheduledPosts", value: "12" },
    { labelKey: "dashboard.overview.stats.thisWeek", value: "5" },
    { labelKey: "dashboard.overview.stats.platforms", value: "4" },
  ]

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((item) => {
          const label = t(item.labelKey)
          return (
            <div
              key={item.labelKey}
              className="
                rounded-xl bg-[#111827]
                border border-white/10 p-5
              "
            >
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-2 text-2xl font-semibold">{item.value}</p>
            </div>
          )
        })}
      </div>

      {/* Upcoming posts */}
      <div className="rounded-xl bg-[#111827] border border-white/10 p-6">
        <h2 className="text-lg font-medium mb-4">
          {t("dashboard.overview.upcomingPosts.title")}
        </h2>

        <div className="space-y-3 text-slate-400">
          <div className="flex justify-between">
            <span>Instagram post</span>
            <span>Tomorrow</span>
          </div>
          <div className="flex justify-between">
            <span>LinkedIn article</span>
            <span>Dec 28</span>
          </div>
        </div>
      </div>
    </div>
  )
}
  