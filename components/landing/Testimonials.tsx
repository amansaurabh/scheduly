import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { t } from "@/lib/translations"

const testimonials = [
  {
    nameKey: "testimonials.user1.name",
    roleKey: "testimonials.user1.role",
    quoteKey: "testimonials.user1.quote",
    initials: "A",
  },
  {
    nameKey: "testimonials.user2.name",
    roleKey: "testimonials.user2.role",
    quoteKey: "testimonials.user2.quote",
    initials: "D",
  },
  {
    nameKey: "testimonials.user3.name",
    roleKey: "testimonials.user3.role",
    quoteKey: "testimonials.user3.quote",
    initials: "A",
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12">
        {t("testimonials.title")}
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <Card
            key={testimonial.nameKey}
            className="bg-[#0B0F19] border border-white/5 p-6"
          >
            <p className="text-slate-300 text-sm leading-relaxed">
              &ldquo;{t(testimonial.quoteKey)}&rdquo;
            </p>

            <div className="mt-6 flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{testimonial.initials}</AvatarFallback>
              </Avatar>

              <div>
                <p className="text-sm font-medium text-white">
                  {t(testimonial.nameKey)}
                </p>
                <p className="text-xs text-slate-400">
                  {t(testimonial.roleKey)}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}