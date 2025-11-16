import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { createClient } from "@/lib/supabase/server"

async function getLatestNews() {
  const supabase = await createClient()
  const { data: news, error } = await supabase
    .from("news")
    .select("*")
    .eq("published", true)
    .order("published_date", { ascending: false })
    .limit(3)

  if (error) {
    console.error("[v0] Error fetching latest news:", error.message)
    return []
  }

  return news || []
}

export async function LatestNews() {
  const featuredNews = await getLatestNews()

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-[#DC143C] hover:bg-[#DC143C]/90">Latest Updates</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Product News & Updates</h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Stay informed about our latest product arrivals, special offers, and auction acquisitions
          </p>
        </div>

        {/* News Grid */}
        {featuredNews.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-neutral-500">No news articles available at the moment. Check back soon!</p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {featuredNews.map((article) => (
                <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48 w-full">
                    <Image
                      src={article.image_url || "/placeholder.svg?height=300&width=400"}
                      alt={article.title}
                      fill
                      className="object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-[#DC143C] hover:bg-[#DC143C]/90">
                      {article.category}
                    </Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-neutral-500 mb-2">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(article.published_date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <CardTitle className="text-lg hover:text-[#DC143C] transition-colors line-clamp-2">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">{article.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="link" className="p-0 h-auto text-[#DC143C] hover:text-[#DC143C]/80" asChild>
                      <Link href="/news">
                        Read More <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center">
              <Button asChild size="lg" className="bg-[#DC143C] hover:bg-[#DC143C]/90">
                <Link href="/news">
                  View All News <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
