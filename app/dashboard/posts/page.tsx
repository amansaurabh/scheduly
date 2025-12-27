import { t } from "@/lib/translations"

export default function PostsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">{t("dashboard.posts.title")}</h1>
        <p className="text-sm text-slate-400 mt-1">
          {t("dashboard.posts.subtitle")}
        </p>
      </div>

      <div className="rounded-xl bg-[#111827] border border-white/10 p-6">
        <p className="text-slate-400 text-sm">
          {t("dashboard.posts.comingSoon")}
        </p>
      </div>
    </div>
  )
}

