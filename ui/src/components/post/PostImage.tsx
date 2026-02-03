import { cn } from "@/lib/utils"

interface PostImageProps {
  src: string
  alt: string
  caption?: string
  priority?: boolean
  fullWidth?: boolean
}

export function PostImage({ src, alt, caption, priority = false, fullWidth = false }: PostImageProps) {
  return (
    <figure className={cn("my-8", fullWidth && "-mx-4 sm:-mx-6 lg:-mx-12")}>
      <div className={cn(
        "relative overflow-hidden rounded-xl bg-muted",
        fullWidth ? "aspect-[21/9]" : "aspect-video"
      )}>
        <img
          src={src || "/placeholder.svg"}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className="w-full h-full object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
