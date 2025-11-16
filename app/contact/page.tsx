import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Page Header */}
        <div className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Contact Us</h1>
            <p className="text-muted-foreground">Get in touch with our team for any questions or support</p>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="mb-4 text-2xl font-bold">Get in Touch</h2>
                <p className="text-pretty leading-relaxed text-muted-foreground">
                  Have questions about our parts or services? Our experienced team is here to help you find exactly what
                  you need. We typically respond to all inquiries within 24 hours.
                </p>
              </div>

              <div className="space-y-4">
                <Card>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Email</h3>
                      <a href="mailto:info@japanparts.com" className="text-sm text-muted-foreground hover:text-primary">
                        admin@kizunapathways.com
                      </a>
                      <p className="mt-1 text-xs text-muted-foreground">For general inquiries and quotes</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Phone</h3>
                      <a href="tel:+817089028076" className="text-sm text-muted-foreground hover:text-primary">
                        +81-7089028076
                      </a>
                      <p className="mt-1 text-xs text-muted-foreground">Mon-Fri, 9:00 AM - 6:00 PM JST</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Office Location</h3>
                      <p className="text-sm text-muted-foreground">Tokyo, Japan</p>
                      <p className="mt-1 text-xs text-muted-foreground">Serving customers worldwide</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Business Hours</h3>
                      <p className="text-sm text-muted-foreground">Monday - Friday: 9:00 AM - 6:00 PM JST</p>
                      <p className="text-sm text-muted-foreground">Saturday - Sunday: Closed</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <div>
                <h2 className="mb-4 text-2xl font-bold">Quick Actions</h2>
                <p className="text-pretty leading-relaxed text-muted-foreground">
                  Choose the best way to reach us based on your needs
                </p>
              </div>

              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <MessageSquare className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Request a Quote</h3>
                  <p className="mb-4 text-pretty text-sm text-muted-foreground">
                    Looking for specific parts? Fill out our inquiry form and get a detailed quote within 24 hours.
                  </p>
                  <Button asChild className="w-full">
                    <Link href="/inquiry">Submit Inquiry Form</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="mb-4 text-lg font-semibold">Frequently Asked Questions</h3>
                  <ul className="space-y-3 text-sm">
                    <li>
                      <Link href="/faq" className="text-muted-foreground hover:text-primary">
                        How do I place an order?
                      </Link>
                    </li>
                    <li>
                      <Link href="/faq" className="text-muted-foreground hover:text-primary">
                        What are the shipping costs?
                      </Link>
                    </li>
                    <li>
                      <Link href="/faq" className="text-muted-foreground hover:text-primary">
                        Do you ship internationally?
                      </Link>
                    </li>
                    <li>
                      <Link href="/faq" className="text-muted-foreground hover:text-primary">
                        What payment methods do you accept?
                      </Link>
                    </li>
                  </ul>
                  <Button asChild variant="outline" className="mt-4 w-full bg-transparent">
                    <Link href="/faq">View All FAQs</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
