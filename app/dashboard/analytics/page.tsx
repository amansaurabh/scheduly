import { t } from "@/lib/translations"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">{t("dashboard.analytics.title")}</h1>
        <p className="text-sm text-slate-400 mt-1">
          {t("dashboard.analytics.subtitle")}
        </p>
      </div>

      <div className="rounded-xl bg-[#111827] border border-white/10 p-6">
        <p className="text-slate-400 text-sm">
          {t("dashboard.analytics.comingSoon")}
        </p>
      </div>
    </div>
  )
}

