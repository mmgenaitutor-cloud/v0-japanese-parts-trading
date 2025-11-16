import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CatalogFilters } from "@/components/catalog-filters"
import { CatalogGrid } from "@/components/catalog-grid"
import { Suspense } from "react"

export default function CatalogPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Page Header */}
        <div className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Parts Catalog</h1>
            <p className="text-muted-foreground">
              Browse our extensive inventory of Japanese automotive and heavy equipment parts
            </p>
          </div>
        </div>

        {/* Catalog Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Filters Sidebar */}
            <aside className="lg:w-64">
              <Suspense fallback={<div>Loading filters...</div>}>
                <CatalogFilters />
              </Suspense>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <Suspense fallback={<div>Loading products...</div>}>
                <CatalogGrid />
              </Suspense>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
