import { t } from "@/lib/translations"

export default function CTA() {
  return (
    <section className="py-20 text-center px-6 bg-[#111827]">
      <h2 className="text-3xl font-bold">
        {t("cta.title")}{" "}
        <span className="text-indigo-400">{t("cta.titleHighlight")}</span>?
      </h2>

      <a
        href="/signup"
        className="mt-6 inline-block bg-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-500 transition"
      >
        {t("cta.button")}
      </a>
    </section>
  )
}

