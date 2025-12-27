"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  FileText,
  Calendar,
  BarChart2,
  Settings,
} from "lucide-react"
import clsx from "clsx"
import { t } from "@/lib/translations"

const navItems = [
  {
    labelKey: "dashboard.sidebar.overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    labelKey: "dashboard.sidebar.posts",
    href: "/dashboard/posts",
    icon: FileText,
  },
  {
    labelKey: "dashboard.sidebar.calendar",
    href: "/dashboard/calendar",
    icon: Calendar,
  },
  {
    labelKey: "dashboard.sidebar.analytics",
    href: "/dashboard/analytics",
    icon: BarChart2,
  },
  {
    labelKey: "dashboard.sidebar.settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-full h-full bg-[#0F172A] border-r border-white/10 flex flex-col">
      {/* Logo */}
      <div className="h-16 px-0 md:px-0 lg:px-6 flex items-center justify-center md:justify-center lg:justify-start font-semibold text-indigo-400">
        <span className="hidden lg:inline">Scheduly</span>
        <span className="lg:hidden text-lg">S</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 md:px-2 lg:px-3 space-y-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))

          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "group relative flex items-center gap-0 md:gap-0 lg:gap-3 rounded-lg px-0 md:px-0 lg:px-3 justify-center md:justify-center lg:justify-start py-2 text-sm transition-all",
                isActive
                  ? "bg-white/5 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              {/* Active indicator */}
              <span
                className={clsx(
                  "absolute left-0 h-6 w-1 rounded-r-full bg-indigo-500 transition-opacity",
                  isActive ? "opacity-100" : "opacity-0"
                )}
              />

              <Icon
                className={clsx(
                  "h-5 w-5 md:h-5 md:w-5 lg:h-4 lg:w-4 transition-colors flex-shrink-0",
                  isActive
                    ? "text-indigo-400"
                    : "text-slate-500 group-hover:text-slate-300"
                )}
              />

              <span className="hidden lg:inline">{t(item.labelKey)}</span>
            </Link>
          )
        })}
      </nav>

      {/* User (bottom) */}
      <div className="p-2 md:p-2 lg:p-4 border-t border-white/10">
        <div className="flex items-center gap-0 md:gap-0 lg:gap-3 justify-center md:justify-center lg:justify-start rounded-lg border border-white/10 bg-white/5 px-0 md:px-0 lg:px-3 py-2">
          <div className="h-8 w-8 rounded-full bg-indigo-500/80 flex items-center justify-center text-sm font-semibold flex-shrink-0">
            A
          </div>

          <div className="text-sm hidden lg:block">
            <p className="font-medium leading-none">Aman Saurabh</p>
            <p className="text-xs text-slate-400">{t("dashboard.sidebar.user.plan")}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
