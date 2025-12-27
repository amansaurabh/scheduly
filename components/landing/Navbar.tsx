"use client"

import { useEffect, useState } from "react"
import { t } from "@/lib/translations"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      className={`
        fixed top-0 w-full z-50 transition-all
        ${scrolled
          ? "bg-[#0B0F19]/85 backdrop-blur-xl shadow-lg"
          : "bg-transparent"}
      `}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="font-semibold text-lg">{t("navbar.logo")}</div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
          <a href="#features" className="hover:text-white">
            {t("navbar.features")}
          </a>
          <a href="#pricing" className="hover:text-white">
            {t("navbar.pricing")}
          </a>
          <a href="/login" className="hover:text-white">
            {t("navbar.login")}
          </a>
          <a
            href="/signup"
            className="bg-indigo-600 px-4 py-2 rounded-md text-white hover:bg-indigo-500 transition"
          >
            {t("navbar.tryFree")}
          </a>
        </nav>
      </div>
    </nav>
  )
}
