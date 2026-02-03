import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-sm border-b border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a 
          href="/" 
          className="text-xl font-semibold text-foreground tracking-tight hover:text-primary transition-colors"
        >
          Supeł
        </a>
        
        <div className="flex items-center gap-8">
          <a
            href="#posts"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Posts
          </a>
          <a
            href="#apps"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Apps
          </a>
        </div>
      </div>
    </nav>
  )
}
