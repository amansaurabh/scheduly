import { Calendar, Sparkles, LayoutDashboard } from "lucide-react"
import { Card } from "@/components/ui/card"
import { t } from "@/lib/translations"

const features = [
  {
    titleKey: "features.smartScheduling.title",
    descriptionKey: "features.smartScheduling.description",
    icon: Calendar,
  },
  {
    titleKey: "features.aiSuggestions.title",
    descriptionKey: "features.aiSuggestions.description",
    icon: Sparkles,
  },
  {
    titleKey: "features.unifiedDashboard.title",
    descriptionKey: "features.unifiedDashboard.description",
    icon: LayoutDashboard,
  },
]

export default function Features() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold">{t("features.title")}</h2>
      <p className="text-slate-400 mt-2 mb-12">
        {t("features.subtitle")}
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map(({ titleKey, descriptionKey, icon: Icon }) => (
          <Card
            key={titleKey}
            className="bg-[#0F172A] border border-white/10 p-6 text-left
                       hover:border-indigo-500/40 transition"
          >
            <Icon className="text-indigo-400 mb-4" size={24} />
            <h3 className="text-lg text-white font-semibold">{t(titleKey)}</h3>
            <p className="mt-2 text-sm text-slate-400">{t(descriptionKey)}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
