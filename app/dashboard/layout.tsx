"use client"
import Sidebar from "@/components/dashboard/Sidebar"
import PostComposer from "@/components/dashboard/PostComposer"
import { PostComposerProvider, usePostComposer } from "@/contexts/PostComposerContext"
import { Menu } from "lucide-react"
import { useState, useEffect } from "react"

function DashboardContent({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { isOpen, closeComposer, prefilledDate } = usePostComposer()

  // ESC key handler
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeComposer()
      }
    }
    window.addEventListener("keydown", handleEsc)
    return () => window.removeEventListener("keydown", handleEsc)
  }, [isOpen, closeComposer])

  return (
    <div className="h-screen flex bg-[#0B0F19] text-white overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

<aside
        className={`
          fixed md:static lg:static z-50
          h-full w-16 md:w-16 lg:w-64
          bg-[#0B0F19]
          border-r border-white/10
          transition-transform md:transition-none
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <Sidebar />
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col">
        {/* Topbar / Month switcher container */}
        <header
          className="
            sticky top-0 z-30
            h-16 flex-shrink-0
            border-b border-white/10
            bg-[#0B0F19]/80
            backdrop-blur
            px-6
            flex items-center justify-between
          "
        >
        <button
            className="md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5 text-slate-300" />
          </button>
          {/* Left */}
          <h1 className="text-lg font-medium">
            Dashboard
          </h1>

          {/* Right actions */}
            <div className="h-8 w-8 rounded-full bg-indigo-500/80" />
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>

      {/* Post Composer */}
      <PostComposer
        isOpen={isOpen}
        onClose={closeComposer}
        prefilledDate={prefilledDate}
      />
    </div>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <PostComposerProvider>
      <DashboardContent>{children}</DashboardContent>
    </PostComposerProvider>
  )
}
