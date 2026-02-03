import { Layers, Zap, FileText, Calculator } from "lucide-react"
import { cn } from "@/lib/utils"

const apps = [
  {
    id: 1,
    name: "Untangle",
    description: "Visual problem decomposition tool",
    icon: Layers,
  },
  {
    id: 2,
    name: "QuickCalc",
    description: "Fast calculations, smart results",
    icon: Calculator,
  },
  {
    id: 3,
    name: "NoteFlow",
    description: "Seamless note-taking experience",
    icon: FileText,
  },
  {
    id: 4,
    name: "SparkLaunch",
    description: "Ship ideas faster than ever",
    icon: Zap,
  },
]

export function AppsSection() {
  return (
    <section id="apps" className="py-24 px-6 bg-secondary/50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-semibold text-foreground mb-16 text-center">
          Apps
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {apps.map((app) => {
            const Icon = app.icon
            return (
              <div
                key={app.id}
                className={cn(
                  "group p-6 bg-card rounded-xl border border-border",
                  "hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
                  "cursor-pointer"
                )}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  {app.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {app.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
