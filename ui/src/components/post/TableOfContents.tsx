import { cn } from "@/lib/utils"
import { List } from "lucide-react"

interface TocItem {
  id: string
  title: string
  level: 2 | 3
}

interface TableOfContentsProps {
  items: TocItem[]
  className?: string
}

export function TableOfContents({ items, className }: TableOfContentsProps) {
  const handleClick = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      className={cn(
        "my-8 p-5 rounded-xl bg-muted/50 border",
        className
      )}
      aria-label="Table of contents"
    >
      <div className="flex items-center gap-2 mb-4">
        <List className="w-4 h-4 text-muted-foreground" />
        <span className="font-semibold text-foreground">Table of Contents</span>
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleClick(item.id)}
              className={cn(
                "text-left text-muted-foreground hover:text-primary transition-colors text-sm",
                item.level === 3 && "ml-4"
              )}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
