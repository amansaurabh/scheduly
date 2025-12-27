"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type PostComposerContextType = {
  isOpen: boolean
  openComposer: (prefilledDate?: Date) => void
  closeComposer: () => void
  prefilledDate?: Date
}

const PostComposerContext = createContext<PostComposerContextType | undefined>(
  undefined
)

export function PostComposerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [prefilledDate, setPrefilledDate] = useState<Date | undefined>()

  const openComposer = (date?: Date) => {
    setPrefilledDate(date)
    setIsOpen(true)
  }

  const closeComposer = () => {
    setIsOpen(false)
    // Keep prefilledDate until next open to preserve state
  }

  return (
    <PostComposerContext.Provider
      value={{ isOpen, openComposer, closeComposer, prefilledDate }}
    >
      {children}
    </PostComposerContext.Provider>
  )
}

export function usePostComposer() {
  const context = useContext(PostComposerContext)
  if (context === undefined) {
    throw new Error("usePostComposer must be used within PostComposerProvider")
  }
  return context
}

