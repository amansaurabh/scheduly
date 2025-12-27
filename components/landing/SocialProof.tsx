import { Twitter, Linkedin, Youtube, Instagram } from "lucide-react"
import { t } from "@/lib/translations"

const platforms = [
  { name: "Twitter", icon: Twitter },
  { name: "LinkedIn", icon: Linkedin },
  { name: "YouTube", icon: Youtube },
  { name: "Instagram", icon: Instagram },
]

export default function SocialProof() {
  return (
    <section className="py-16 bg-[#0B0F19]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-slate-400 text-sm mb-6">
          {t("socialProof.trustedBy")}
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {platforms.map(({ name, icon: Icon }) => (
            <div
              key={name}
              className="flex items-center gap-2 px-5 py-3 rounded-xl
                         bg-[#111827] border border-white/10
                         text-slate-300 hover:text-white
                         transition"
            >
              <Icon size={18} />
              <span className="text-sm">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
