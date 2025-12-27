const platformStyles = {
  instagram: "bg-pink-500/20 text-pink-300",
  linkedin: "bg-blue-500/20 text-blue-300",
  twitter: "bg-slate-500/20 text-slate-300",
  youtube: "bg-red-500/20 text-red-300",
}

type Platform = keyof typeof platformStyles

export default function PostChip({
  title,
  platform,
}: {
  title: string
  platform: Platform
}) {
  return (
    <div
      className={`
        ${platformStyles[platform]}
        rounded-md px-2 py-1 text-xs
        cursor-grab
        transition-all duration-200 ease-out
        hover:scale-[1.03]
        hover:bg-opacity-30
        active:cursor-grabbing
        animate-fade-in
      `}
    >
      {title}
    </div>
  )
}
