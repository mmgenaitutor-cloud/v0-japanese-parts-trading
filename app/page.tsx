import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/hero"
import { Categories } from "@/components/categories"
import { Features } from "@/components/features"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <Features />
      </main>
      <Footer />
    </>
  )
}
