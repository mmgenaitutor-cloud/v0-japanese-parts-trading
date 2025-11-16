import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plane, Ship, Package, Clock } from "lucide-react"

export default function ShippingPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Page Header */}
        <div className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Shipping Information</h1>
            <p className="text-muted-foreground">Fast and reliable delivery to over 100 countries worldwide</p>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          {/* Shipping Methods */}
          <div className="mb-16">
            <h2 className="mb-8 text-center text-2xl font-bold">Shipping Methods</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Plane className="h-6 w-6" />
                    </div>
                    <Badge>Fastest</Badge>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">Air Freight</h3>
                  <p className="mb-4 text-pretty text-sm text-muted-foreground">
                    Express delivery for urgent orders. Best for smaller, lighter parts.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Delivery Time:</span>
                      <span className="font-medium">3-7 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Best For:</span>
                      <span className="font-medium">Small parts</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Ship className="h-6 w-6" />
                    </div>
                    <Badge variant="secondary">Most Economical</Badge>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">Sea Freight</h3>
                  <p className="mb-4 text-pretty text-sm text-muted-foreground">
                    Cost-effective option for large or heavy parts. Ideal for bulk orders.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Delivery Time:</span>
                      <span className="font-medium">4-8 weeks</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Best For:</span>
                      <span className="font-medium">Large parts</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Package className="h-6 w-6" />
                    </div>
                    <Badge variant="outline">Balanced</Badge>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">EMS / Courier</h3>
                  <p className="mb-4 text-pretty text-sm text-muted-foreground">
                    Reliable international courier service with tracking. Good balance of speed and cost.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Delivery Time:</span>
                      <span className="font-medium">5-10 days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Best For:</span>
                      <span className="font-medium">Medium parts</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Shipping Process */}
          <div className="mb-16">
            <h2 className="mb-8 text-center text-2xl font-bold">Our Shipping Process</h2>
            <div className="mx-auto max-w-3xl space-y-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      1
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Order Processing</h3>
                      <p className="text-pretty text-sm text-muted-foreground">
                        Once payment is confirmed, we begin processing your order immediately. Parts are inspected,
                        tested, and prepared for shipping.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      2
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Professional Packaging</h3>
                      <p className="text-pretty text-sm text-muted-foreground">
                        Parts are carefully packaged using appropriate materials to ensure safe transit. Fragile items
                        receive extra protection.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      3
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Documentation</h3>
                      <p className="text-pretty text-sm text-muted-foreground">
                        All necessary export documents, invoices, and certificates are prepared for customs clearance.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                      4
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold">Tracking Information</h3>
                      <p className="text-pretty text-sm text-muted-foreground">
                        You'll receive tracking details via email once your shipment departs. Monitor your package every
                        step of the way.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid gap-8 lg:grid-cols-2">
            

            
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
