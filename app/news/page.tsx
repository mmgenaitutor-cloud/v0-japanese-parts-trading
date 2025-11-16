import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar, Tag, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { createClient } from "@/lib/supabase/server"

async function getNews() {
  const supabase = await createClient()
  const { data: news, error } = await supabase
    .from("news")
    .select("*")
    .eq("published", true)
    .order("published_date", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching news:", error.message)
    return []
  }

  return news || []
}

export default async function NewsPage() {
  const newsArticles = await getNews()

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-neutral-50 to-white">
        <section className="relative bg-gradient-to-r from-neutral-900 to-neutral-800 text-white py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="/automotive-parts-warehouse-with-organized-shelves.jpg"
              alt="News Background"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="container relative z-10 mx-auto px-4">
            <div className="max-w-3xl">
              <Badge className="mb-4 bg-[#DC143C] hover:bg-[#DC143C]/90">Latest Updates</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Product News & Updates</h1>
              <p className="text-lg text-neutral-300">
                Stay informed about our latest product arrivals, special offers, and auction acquisitions. We regularly
                update our inventory with premium Japanese auto parts.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-6">
              {newsArticles.length === 0 ? (
                <Card className="p-8 text-center">
                  <p className="text-neutral-500">No news articles available at the moment. Check back soon!</p>
                </Card>
              ) : (
                newsArticles.map((article) => (
                  <Dialog key={article.id}>
                    <DialogTrigger asChild>
                      <Card className="overflow-hidden hover:shadow-lg transition-all cursor-pointer hover:border-[#DC143C]/50">
                        <div className="flex flex-col md:flex-row">
                          <div className="relative h-48 md:h-auto md:w-64 flex-shrink-0">
                            <Image
                              src={article.image_url || "/placeholder.svg?height=400&width=600"}
                              alt={article.title}
                              fill
                              className="object-cover"
                            />
                            <Badge className="absolute top-4 left-4 bg-[#DC143C] hover:bg-[#DC143C]/90">
                              {article.category}
                            </Badge>
                          </div>
                          <div className="flex-1">
                            <CardHeader>
                              <div className="flex items-center gap-2 text-sm text-neutral-500 mb-2">
                                <Calendar className="h-4 w-4" />
                                <span>
                                  {new Date(article.published_date).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  })}
                                </span>
                              </div>
                              <CardTitle className="text-xl hover:text-[#DC143C] transition-colors">
                                {article.title}
                              </CardTitle>
                              <CardDescription className="text-base">{article.excerpt}</CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="flex flex-wrap gap-2 mb-4">
                                {article.tags?.map((tag: string) => (
                                  <Badge key={tag} variant="outline" className="text-xs">
                                    <Tag className="h-3 w-3 mr-1" />
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                              <Button variant="link" className="p-0 h-auto text-[#DC143C] hover:text-[#DC143C]/80">
                                Read More <ArrowRight className="ml-2 h-4 w-4" />
                              </Button>
                            </CardContent>
                          </div>
                        </div>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-5xl max-h-[100vh] overflow-y-auto">
                      <DialogHeader>
                        <div className="relative h-64 w-full mb-4 rounded-lg overflow-hidden">
                          <Image
                            src={article.image_url || "/placeholder.svg?height=400&width=800"}
                            alt={article.title}
                            fill
                            className="object-cover"
                          />
                          <Badge className="absolute top-4 left-4 bg-[#DC143C] hover:bg-[#DC143C]/90">
                            {article.category}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-neutral-500 mb-2">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {new Date(article.published_date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                        <DialogTitle className="text-2xl">{article.title}</DialogTitle>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {article.tags?.map((tag: string) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              <Tag className="h-3 w-3 mr-1" />
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </DialogHeader>
                      <DialogDescription className="text-base leading-relaxed text-neutral-700 whitespace-pre-line">
                        {article.full_content}
                      </DialogDescription>
                      <div className="flex gap-4 pt-4">
                        <Button asChild size="lg" className="bg-[#DC143C] hover:bg-[#DC143C]/90">
                          <Link href="/inquiry">Request Quote</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline">
                          <Link href="/catalog">Browse Catalog</Link>
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                ))
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-neutral-100">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Looking for Specific Parts?</h2>
            <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
              Can't find what you're looking for in our news? Browse our full catalog or submit an inquiry for custom
              part requests.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-[#DC143C] hover:bg-[#DC143C]/90">
                <Link href="/catalog">Browse Catalog</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/inquiry">Submit Inquiry</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
