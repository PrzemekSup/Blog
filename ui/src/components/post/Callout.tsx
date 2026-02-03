import { cn } from "@/lib/utils"
import { AlertCircle, Info, Lightbulb, AlertTriangle } from "lucide-react"
import type { ReactNode } from "react"

type CalloutType = "info" | "tip" | "warning" | "important"

interface CalloutProps {
  type?: CalloutType
  title?: string
  children: ReactNode
}

const calloutConfig = {
  info: {
    icon: Info,
    styles: "bg-primary/5 border-primary/20 text-primary",
    titleColor: "text-primary",
  },
  tip: {
    icon: Lightbulb,
    styles: "bg-accent/10 border-accent/30 text-accent",
    titleColor: "text-accent",
  },
  warning: {
    icon: AlertTriangle,
    styles: "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400",
    titleColor: "text-amber-600 dark:text-amber-400",
  },
  important: {
    icon: AlertCircle,
    styles: "bg-destructive/10 border-destructive/30 text-destructive",
    titleColor: "text-destructive",
  },
}

export function Callout({ type = "info", title, children }: CalloutProps) {
  const config = calloutConfig[type]
  const Icon = config.icon

  return (
    <aside
      className={cn(
        "my-8 rounded-xl border-l-4 px-5 py-4",
        config.styles
      )}
    >
      <div className="flex gap-3">
        <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          {title && (
            <p className={cn("font-semibold mb-1", config.titleColor)}>
              {title}
            </p>
          )}
          <div className="text-foreground text-sm leading-relaxed [&_p]:mb-2 [&_p:last-child]:mb-0">
            {children}
          </div>
        </div>
      </div>
    </aside>
  )
}
