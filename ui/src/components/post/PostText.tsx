import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface ParagraphProps {
  children: ReactNode
  className?: string
  lead?: boolean
}

export function Paragraph({ children, className, lead = false }: ParagraphProps) {
  return (
    <p
      className={cn(
        "mb-6 leading-relaxed text-foreground",
        lead && "text-lg text-muted-foreground",
        className
      )}
    >
      {children}
    </p>
  )
}

interface HeadingProps {
  children: ReactNode
  className?: string
  id?: string
}

export function Heading2({ children, className, id }: HeadingProps) {
  return (
    <h2
      id={id}
      className={cn(
        "text-2xl sm:text-3xl font-bold text-foreground mt-12 mb-4 scroll-mt-24 text-balance",
        className
      )}
    >
      {children}
    </h2>
  )
}

export function Heading3({ children, className, id }: HeadingProps) {
  return (
    <h3
      id={id}
      className={cn(
        "text-xl sm:text-2xl font-semibold text-foreground mt-10 mb-3 scroll-mt-24 text-balance",
        className
      )}
    >
      {children}
    </h3>
  )
}

export function Heading4({ children, className, id }: HeadingProps) {
  return (
    <h4
      id={id}
      className={cn(
        "text-lg font-semibold text-foreground mt-8 mb-2 scroll-mt-24",
        className
      )}
    >
      {children}
    </h4>
  )
}

interface ListProps {
  children: ReactNode
  className?: string
  ordered?: boolean
}

export function List({ children, className, ordered = false }: ListProps) {
  const Tag = ordered ? "ol" : "ul"
  return (
    <Tag
      className={cn(
        "mb-6 pl-6 space-y-2 text-foreground",
        ordered ? "list-decimal" : "list-disc",
        className
      )}
    >
      {children}
    </Tag>
  )
}

interface ListItemProps {
  children: ReactNode
  className?: string
}

export function ListItem({ children, className }: ListItemProps) {
  return (
    <li className={cn("leading-relaxed pl-1", className)}>
      {children}
    </li>
  )
}

interface InlineCodeProps {
  children: ReactNode
}

export function InlineCode({ children }: InlineCodeProps) {
  return (
    <code className="px-1.5 py-0.5 rounded-md bg-muted font-mono text-sm text-foreground">
      {children}
    </code>
  )
}

interface BlockquoteProps {
  children: ReactNode
  author?: string
  className?: string
}

export function Blockquote({ children, author, className }: BlockquoteProps) {
  return (
    <blockquote
      className={cn(
        "my-8 border-l-4 border-primary/40 pl-6 py-2 italic text-muted-foreground",
        className
      )}
    >
      <div className="text-lg leading-relaxed">{children}</div>
      {author && (
        <footer className="mt-3 text-sm font-medium text-foreground not-italic">
          — {author}
        </footer>
      )}
    </blockquote>
  )
}

interface LinkProps {
  href: string
  children: ReactNode
  external?: boolean
}

export function PostLink({ href, children, external = false }: LinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors"
    >
      {children}
    </a>
  )
}
