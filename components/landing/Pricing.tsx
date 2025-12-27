import { t } from "@/lib/translations"

const plans = [
  {
    planKey: "pricing.plans.free",
    highlighted: false,
  },
  {
    planKey: "pricing.plans.starter",
    highlighted: true,
  },
  {
    planKey: "pricing.plans.pro",
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section className="py-24 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">
          {t("pricing.title")}
        </h2>
        <p className="text-gray-400 text-center mt-4">
          {t("pricing.subtitle")}
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {plans.map(({ planKey, highlighted }) => {
            const featuresArray = t(`${planKey}.features`)
            const plan = {
              name: t(`${planKey}.name`) as string,
              price: t(`${planKey}.price`) as string,
              description: t(`${planKey}.description`) as string,
              cta: t(`${planKey}.cta`) as string,
              features: Array.isArray(featuresArray) ? featuresArray : [],
            }

            return (
              <div
                key={planKey}
                className={`rounded-xl p-6 border ${
                  highlighted
                    ? "border-indigo-500 bg-[#111827]"
                    : "border-white/10 bg-[#0F172A]"
                }`}
              >
                {highlighted && (
                  <span className="text-xs text-indigo-400 font-medium">
                    {t("pricing.mostPopular")}
                  </span>
                )}

                <h3 className="text-xl font-semibold mt-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mt-1">
                  {plan.description}
                </p>

                <div className="text-4xl font-bold mt-4">
                  {plan.price}
                  <span className="text-sm text-gray-400">
                    {t("pricing.perMonth")}
                  </span>
                </div>

                <ul className="mt-6 space-y-2 text-sm text-gray-300">
                  {plan.features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>

                <button
                  className={`mt-6 w-full py-2 rounded-lg font-medium ${
                    highlighted
                      ? "bg-indigo-600 hover:bg-indigo-500"
                      : "border border-white/10 hover:bg-white/5"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
  