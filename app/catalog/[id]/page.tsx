import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Package, Shield, Truck, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ProductDetailPage() {
  // In a real app, this would fetch data based on the ID
  const product = {
    id: "1",
    name: "Toyota Corolla Engine 1.8L",
    partNumber: "1ZZ-FE-2015",
    category: "Car Parts",
    brand: "Toyota",
    condition: "Used",
    price: 1250,
    image: "/car-engine.jpg",
    inStock: true,
    description:
      "Complete 1.8L engine from Toyota Corolla. Tested and verified working condition. Includes all necessary components for installation. Mileage: 85,000 km. Removed from 2015 model year vehicle.",
    specifications: {
      "Engine Code": "1ZZ-FE",
      Displacement: "1.8L",
      "Cylinder Configuration": "Inline 4",
      "Fuel Type": "Gasoline",
      "Year Range": "2014-2018",
      Mileage: "85,000 km",
      Origin: "Japan",
    },
    compatibility: ["Toyota Corolla (2014-2018)", "Toyota Matrix (2014-2016)", "Pontiac Vibe (2014-2016)"],
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/catalog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Catalog
            </Link>
          </Button>

          {/* Product Details */}
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Image */}
            <div className="overflow-hidden rounded-lg border border-border bg-muted">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="outline">{product.condition}</Badge>
                  <Badge variant="secondary">{product.category}</Badge>
                </div>
                <h1 className="mb-2 text-balance text-3xl font-bold tracking-tight">{product.name}</h1>
                <p className="text-muted-foreground">Part Number: {product.partNumber}</p>
              </div>

              <div className="text-4xl font-bold text-primary">${product.price.toLocaleString()}</div>

              <div className="flex gap-3">
                <Button asChild size="lg" className="flex-1">
                  <Link href={`/inquiry?part=${product.id}`}>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Request Quote
                  </Link>
                </Button>
              </div>

              <Separator />

              {/* Features */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Quality Checked</div>
                    <div className="text-sm text-muted-foreground">Inspected and verified</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Fast Shipping</div>
                    <div className="text-sm text-muted-foreground">Worldwide delivery</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Package className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Secure Packaging</div>
                    <div className="text-sm text-muted-foreground">Protected for transit</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {/* Description */}
            <Card className="lg:col-span-2">
              <CardContent className="p-6">
                <h2 className="mb-4 text-xl font-semibold">Description</h2>
                <p className="text-pretty leading-relaxed text-muted-foreground">{product.description}</p>
              </CardContent>
            </Card>

            {/* Specifications */}
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-xl font-semibold">Specifications</h2>
                <dl className="space-y-3">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key}>
                      <dt className="text-sm font-medium text-muted-foreground">{key}</dt>
                      <dd className="text-sm">{value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>

            {/* Compatibility */}
            <Card className="lg:col-span-3">
              <CardContent className="p-6">
                <h2 className="mb-4 text-xl font-semibold">Compatible Vehicles</h2>
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {product.compatibility.map((vehicle) => (
                    <li key={vehicle} className="flex items-center gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {vehicle}
                    </li>
                  ))}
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
