import { cn } from "@/lib/utils"

interface DividerProps {
  className?: string
  withDots?: boolean
}

export function Divider({ className, withDots = false }: DividerProps) {
  if (withDots) {
    return (
      <div className={cn("flex items-center justify-center gap-2 my-12", className)}>
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
      </div>
    )
  }

  return (
    <hr className={cn("my-12 border-t border-border", className)} />
  )
}
