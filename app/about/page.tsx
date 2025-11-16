import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, Users, Award, Gavel } from "lucide-react"

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Page Header */}
        <div className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">About Us</h1>
            <p className="text-muted-foreground">Your trusted partner for authentic Japanese automotive parts</p>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          {/* Company Overview */}
          <div className="mb-16">
            <div className="mx-auto max-w-3xl text-center">
              <Badge className="mb-4">Established in Japan</Badge>
              <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight">
                Connecting the World to Quality Japanese Parts
              </h2>
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                JapanParts Global specializes in sourcing and exporting premium Japanese automotive and heavy equipment
                parts to customers worldwide. With direct access to Japan's extensive parts market, we provide authentic
                OEM and aftermarket components at competitive prices.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="mb-8 text-center text-2xl font-bold">Our Core Values</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Target className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 font-semibold">Quality First</h3>
                  <p className="text-pretty text-sm text-muted-foreground">
                    Every part is inspected and verified for authenticity and condition
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Users className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 font-semibold">Customer Focus</h3>
                  <p className="text-pretty text-sm text-muted-foreground">
                    Dedicated support team to help you find the right parts
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Gavel className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 font-semibold">Auction Support</h3>
                  <p className="text-pretty text-sm text-muted-foreground">
                    Expert assistance with Japanese automotive auctions
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="h-8 w-8" />
                  </div>
                  <h3 className="mb-2 font-semibold">Expertise</h3>
                  <p className="text-pretty text-sm text-muted-foreground">
                    Years of experience in Japanese automotive industry
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* What We Offer */}
          <div className="mb-16">
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-6 text-2xl font-bold">What We Offer</h2>
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-2 font-semibold">Extensive Inventory</h3>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      Access to thousands of parts for Japanese cars, trucks, and heavy equipment. From common
                      components to rare and hard-to-find items, we can source what you need.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-2 font-semibold">Quality Assurance</h3>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      All parts undergo thorough inspection before shipping. We verify authenticity, test functionality
                      where applicable, and ensure proper packaging for safe delivery.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-2 font-semibold">Competitive Pricing</h3>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      Direct sourcing from Japan allows us to offer competitive prices without compromising on quality.
                      We provide transparent quotes with no hidden fees.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="mb-2 font-semibold">Expert Support</h3>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      Our knowledgeable team can help with part identification, compatibility verification, and
                      technical questions. We're here to ensure you get exactly what you need.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="rounded-lg border border-border bg-muted/30 p-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-4 text-2xl font-bold">Why Choose JapanParts Global?</h2>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                With years of experience in the Japanese automotive industry and a commitment to customer satisfaction,
                we've built a reputation for reliability and quality. Our direct connections in Japan, combined with our
                global logistics network, ensure you receive authentic parts quickly and efficiently, no matter where
                you are in the world.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
