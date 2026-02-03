import { Badge } from "@/components/ui/Badge"
import { Calendar, Clock, ArrowLeft } from "lucide-react"
import { Link } from "react-router-dom"

interface PostHeaderProps {
  title: string
  description: string
  date: string
  readTime: string
  tags?: string[]
}

export function PostHeader({ title, description, date, readTime, tags }: PostHeaderProps) {
  return (
    <header className="mb-12">
      <Link
        to="/#posts"
        className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to posts
      </Link>

      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance leading-tight">
        {title}
      </h1>

      <p className="text-lg text-muted-foreground mb-6 text-pretty leading-relaxed max-w-2xl">
        {description}
      </p>

      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="w-4 h-4" />
          {date}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="w-4 h-4" />
          {readTime}
        </span>
      </div>

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </header>
  )
}
