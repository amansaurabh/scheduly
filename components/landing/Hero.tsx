import { t } from "@/lib/translations"

export default function Hero() {
  return (
    <section className="relative text-center px-6 pt-32 md:pt-36 pb-20 max-w-4xl mx-auto overflow-hidden">
      <div className="relative">
        <div
          aria-hidden
          className="
            absolute inset-0 -z-10
            bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_60%)]
          "
        />
      </div>
      <div className="pointer-events-none absolute inset-0 flex justify-center">
        <div className="h-[400px] w-[400px] rounded-full bg-indigo-500/20 blur-[120px]" />
      </div>

      <h1 className="relative text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight">
        <span className="gradient-text">
          {t("hero.title")}
        </span>
        <br />
        <span className="text-indigo-400">{t("hero.titleHighlight")}</span>
      </h1>

      <p className="relative mt-6 text-slate-400 text-lg">
        {t("hero.description")}
      </p>

      <div className="relative mt-10 flex justify-center gap-4">
        <a
          href="/signup"
          className="group bg-indigo-600 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-[1.03] hover:bg-indigo-500 hover:shadow-[0_0_40px_rgba(99,102,241,0.5)] active:scale-[0.98]"
        >
          {t("hero.startFreeTrial")}
        </a>

        <a
          href="#pricing"
          className="px-6 py-3 rounded-lg border border-white/20 transition hover:bg-white/5 hover:border-white/40 active:scale-[0.98]"
        >
          {t("hero.seePricing")}
        </a>
      </div>
    </section>
  )
}

