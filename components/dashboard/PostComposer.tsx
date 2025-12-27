"use client"

import { useState } from "react"
import { X, Instagram, Linkedin, Twitter, Image, Calendar, Clock } from "lucide-react"

type Platform = "instagram" | "linkedin" | "twitter"

const platforms: { id: Platform; label: string; icon: typeof Instagram }[] = [
  { id: "instagram", label: "Instagram", icon: Instagram },
  { id: "linkedin", label: "LinkedIn", icon: Linkedin },
  { id: "twitter", label: "Twitter", icon: Twitter },
]

const platformPlaceholders: Record<Platform, string> = {
  instagram: "What's on your mind? Share your story...",
  linkedin: "Share professional insights or updates...",
  twitter: "What's happening?",
}

export default function PostComposer({
  isOpen,
  onClose,
  prefilledDate,
}: {
  isOpen: boolean
  onClose: () => void
  prefilledDate?: Date
}) {
  const [isReviewMode, setIsReviewMode] = useState(false)

  const handleScheduleClick = () => {
    setIsReviewMode(true)
  }

  const handleBackToEdit = () => {
    setIsReviewMode(false)
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Slide-over panel */}
      <div
        className={`
          fixed right-0 top-0 bottom-0 z-50
          w-full max-w-lg
          bg-[#0F172A]
          border-l border-white/10
          shadow-2xl
          transform transition-transform duration-200 ease-out
          flex flex-col
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h2 className="text-lg font-semibold">
            {isReviewMode ? "Review post" : "Schedule post"}
          </h2>
          <button
            onClick={onClose}
            className="
              rounded-md p-1.5
              text-slate-400
              hover:bg-white/5 hover:text-white
              transition
            "
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {isReviewMode ? (
            /* Review Mode Preview - Denser spacing */
            <div className="space-y-4">
              {/* Platform badge */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30">
                  <Instagram className="h-4 w-4 text-indigo-400" />
                  <span className="text-sm font-medium text-indigo-300">Instagram</span>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-white/5" />

              {/* Content preview */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Content
                </label>
                <div className="rounded-lg px-4 py-4 border border-white/10 bg-[#0B0F19] text-white text-sm whitespace-pre-wrap min-h-[120px]">
                  Your post content will appear here...
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-white/5" />

              {/* Media preview grid */}
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5">
                  Media (2)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="
                        h-[130px]
                        rounded-md
                        border border-white/5
                        bg-[#0B0F19]
                        flex items-center justify-center
                      "
                    >
                      <Image className="h-5 w-5 text-slate-600" aria-hidden="true" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-white/5" />

              {/* Date & time summary */}
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2 text-slate-300">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  <span>December 15, 2025</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Clock className="h-4 w-4 text-slate-400" />
                  <span>10:00 AM</span>
                </div>
              </div>
            </div>
          ) : (
            /* Edit Mode */
            <div className="space-y-6">
          {/* Platform selector */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Platform
            </label>
            <div className="flex gap-2">
              {platforms.map((platform, index) => {
                const Icon = platform.icon
                const isSelected = index === 0 // Instagram selected by default
                return (
                  <button
                    key={platform.id}
                    className={`
                      flex-1 flex items-center justify-center gap-2
                      rounded-lg px-4 py-3
                      border transition
                      ${
                        isSelected
                          ? "border-indigo-500/60 bg-indigo-500/10 text-white"
                          : "border-white/10 bg-[#0B0F19] text-slate-300 hover:border-indigo-500/40 hover:bg-white/5"
                      }
                    `}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        isSelected ? "text-indigo-400" : "text-current"
                      }`}
                    />
                    <span className="text-sm">{platform.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/5" />

          {/* Text editor */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Content
            </label>
            <div className="relative">
              <textarea
                className="
                  w-full min-h-[200px]
                  rounded-lg px-4 py-3 pb-8
                  border border-white/10
                  bg-[#0B0F19]
                  text-white text-sm
                  placeholder:text-slate-500
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                  resize-none
                "
                placeholder={platformPlaceholders.instagram}
              />
              {/* Character counter - bottom-right */}
              <div className="absolute bottom-2 right-3 text-xs text-slate-400">
                0 / 2,200
              </div>
            </div>
            {/* Helper text */}
            <p className="mt-2 text-xs text-slate-500">
              Supports emojis, hashtags, and links
            </p>
            {/* Platform hints - Instagram selected by default */}
            <p className="mt-1.5 text-xs text-indigo-400/80">
              Reels, captions, hashtags
            </p>
            {/* Platform hints - LinkedIn (hidden, shown when selected) */}
            {/* <p className="mt-1.5 text-xs text-indigo-400/80">
              Professional tone recommended
            </p> */}
            {/* Platform hints - Twitter (hidden, shown when selected) */}
            {/* <p className="mt-1.5 text-xs text-indigo-400/80">
              Max 280 characters
            </p> */}
          </div>

          {/* Divider */}
          <div className="border-t border-white/5" />

          {/* Media upload slot */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Media
            </label>
            <div
              className="
                w-full
                rounded-lg
                border-2 border-dashed border-white/10
                bg-[#0B0F19]
                px-6 py-8
                flex flex-col items-center justify-center gap-2
                text-slate-400
                hover:border-indigo-500/40 hover:bg-white/5 hover:text-slate-300
                transition cursor-pointer
              "
            >
              <Image className="h-6 w-6" aria-hidden="true" />
              <span className="text-sm font-medium">Add media</span>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/5" />

          {/* Date + time selector */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Date
              </label>
              <input
                type="date"
                defaultValue={
                  prefilledDate
                    ? prefilledDate.toISOString().split("T")[0]
                    : undefined
                }
                className="
                  w-full
                  rounded-lg px-4 py-2.5
                  border border-white/10
                  bg-[#0B0F19]
                  text-white text-sm
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                "
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Time
              </label>
              <input
                type="time"
                className="
                  w-full
                  rounded-lg px-4 py-2.5
                  border border-white/10
                  bg-[#0B0F19]
                  text-white text-sm
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                "
              />
            </div>
          </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-white/10 flex items-center gap-3">
          {isReviewMode ? (
            <>
              <button
                onClick={handleBackToEdit}
                className="
                  flex-1
                  rounded-lg px-4 py-2.5
                  border border-white/10
                  bg-transparent
                  text-slate-300 text-sm font-medium
                  hover:bg-white/5 hover:text-white
                  transition
                "
              >
                Back to edit
              </button>
              <button
                className="
                  flex-1
                  rounded-lg px-4 py-2.5
                  bg-indigo-600
                  text-white text-sm font-medium
                  hover:bg-indigo-500
                  transition
                "
              >
                Confirm & schedule
              </button>
            </>
          ) : (
            <>
              <button
                className="
                  flex-1
                  rounded-lg px-4 py-2.5
                  border border-white/10
                  bg-transparent
                  text-slate-300 text-sm font-medium
                  hover:bg-white/5 hover:text-white
                  transition
                "
              >
                Save draft
              </button>
              <button
                onClick={handleScheduleClick}
                className="
                  flex-1
                  rounded-lg px-4 py-2.5
                  bg-indigo-600
                  text-white text-sm font-medium
                  hover:bg-indigo-500
                  transition
                "
              >
                Schedule post
              </button>
            </>
          )}
        </div>
      </div>
    </>
  )
}

