import { Navigation } from "@/components/Navigation"
import { HeroSection } from "@/components/HeroSection"
import { WelcomeSection } from "@/components/WelcomeSection"
import { PostsSection } from "@/components/PostsSection"
import { AppsSection } from "@/components/AppsSection"
import { Footer } from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <WelcomeSection />
      <PostsSection />
      <AppsSection />
      <Footer />
    </main>
  )
}
