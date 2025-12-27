import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { t } from "@/lib/translations"

const faqs = [
  {
    qKey: "faq.items.freeToUse.q",
    aKey: "faq.items.freeToUse.a",
  },
  {
    qKey: "faq.items.platforms.q",
    aKey: "faq.items.platforms.a",
  },
  {
    qKey: "faq.items.scheduleInAdvance.q",
    aKey: "faq.items.scheduleInAdvance.a",
  },
  {
    qKey: "faq.items.teams.q",
    aKey: "faq.items.teams.a",
  },
]

export default function FAQ() {
  return (
    <section className="py-20 bg-[#0B0F19]">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-white mb-10">
          {t("faq.title")}
        </h2>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((item, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-xl border border-white/10 bg-[#0F172A] px-6
                 transition data-[state=open]:bg-[#111827]"
            >
              <AccordionTrigger className="text-left text-base font-medium text-white hover:no-underline">
                {t(item.qKey)}
              </AccordionTrigger>

              <AccordionContent className="text-sm text-slate-400 leading-relaxed">
                {t(item.aKey)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
