import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const posts = [
  {
    id: 1,
    title: "The Art of Problem Decomposition",
    description: "Breaking down complex challenges into manageable pieces is a skill that transforms how you approach any technical problem.",
    image: "/images/post-1.jpg",
    href: "/posts/problem-decomposition",
  },
  {
    id: 2,
    title: "Building for Clarity",
    description: "Why clarity in code architecture matters more than clever solutions, and how to achieve it in your projects.",
    image: "/images/post-2.jpg",
    href: "/posts/building-for-clarity",
  },
  {
    id: 3,
    title: "Tools That Think With You",
    description: "Exploring the intersection of developer tools and cognitive workflows. How the right tools amplify your thinking.",
    image: "/images/post-3.jpg",
    href: "/posts/tools-that-think",
  },
]

export function PostsSection() {
  return (
    <section id="posts" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-semibold text-foreground mb-16 text-center">
          Recent Posts
        </h2>

        <div className="space-y-24">
          {posts.map((post, index) => (
            <article
              key={post.id}
              className={cn(
                "flex flex-col gap-8",
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              )}
            >
              {/* Image */}
              <div className="flex-1">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-muted">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-3 text-balance">
                  {post.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {post.description}
                </p>
                <Link
                  to={post.href}
                  className="group inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                >
                  Read more
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
