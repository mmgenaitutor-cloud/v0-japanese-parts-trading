import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, FileText, CreditCard, Package, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function HowToOrderPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Page Header */}
        <div className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">How to Order</h1>
            <p className="text-muted-foreground">Simple steps to get the parts you need</p>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          {/* Process Steps */}
          <div className="mb-16">
            <h2 className="mb-8 text-center text-2xl font-bold">Ordering Process</h2>
            <div className="mx-auto max-w-4xl space-y-6">
              <Card>
                <CardContent className="flex gap-6 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    1
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <Search className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">Find Your Part</h3>
                    </div>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      Browse our catalog or use the search function to find the part you need. If you can't find it,
                      don't worry - we can source most Japanese parts even if they're not listed.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex gap-6 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    2
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">Submit an Inquiry</h3>
                    </div>
                    <p className="mb-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                      Fill out our inquiry form with details about the part you need. Include as much information as
                      possible: part number, vehicle make/model, year, and any specific requirements.
                    </p>
                    <Button asChild size="sm">
                      <Link href="/inquiry">Submit Inquiry Form</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex gap-6 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    3
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">Receive a Quote</h3>
                    </div>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      Our team will review your inquiry and send you a detailed quote within 24 hours. The quote will
                      include the part price, shipping cost, estimated delivery time, and payment instructions.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex gap-6 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    4
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">Confirm and Pay</h3>
                    </div>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      Review the quote and confirm your order. We accept various payment methods including bank
                      transfer, PayPal, and credit cards. Once payment is received, we'll begin processing your order.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex gap-6 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    5
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <Package className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">Shipping and Delivery</h3>
                    </div>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      We'll carefully package your parts and ship them via your preferred carrier. You'll receive
                      tracking information to monitor your shipment. Delivery times vary by location and shipping
                      method.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex gap-6 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                    6
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">Receive Your Parts</h3>
                    </div>
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      Your parts arrive safely at your location. If you have any questions or concerns about your order,
                      our support team is always ready to help.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid gap-8 lg:grid-cols-2">
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4 text-lg font-semibold">Important Notes</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>All prices are subject to change based on market conditions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>Shipping costs vary by destination and vehicle size</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>Import duties and taxes are the responsibility of the buyer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>Delivery times are estimates and may vary</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
