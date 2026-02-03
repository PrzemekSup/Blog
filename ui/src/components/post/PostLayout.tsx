import type { ReactNode } from "react"

interface PostLayoutProps {
  children: ReactNode
}

export function PostLayout({ children }: PostLayoutProps) {
  return (
    <article className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
        {children}
      </div>
    </article>
  )
}

interface PostContentProps {
  children: ReactNode
}

export function PostContent({ children }: PostContentProps) {
  return (
    <div className="prose-custom">
      {children}
    </div>
  )
}
