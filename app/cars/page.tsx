import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Car, CheckCircle2, TrendingUp, Shield } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const carMakers = [
  {
    name: "Toyota",
    logo: "/toyota-logo.png",
    description: "World's largest automaker known for reliability and innovation",
    popularModels: ["Corolla", "Camry", "Land Cruiser", "Prius", "RAV4", "Hilux"],
    specialties: ["Hybrid Technology", "SUVs", "Sedans", "Trucks"],
    image: "/toyota-cars-lineup.jpg",
  },
  {
    name: "Honda",
    logo: "/honda-logo.png",
    description: "Renowned for engineering excellence and fuel efficiency",
    popularModels: ["Civic", "Accord", "CR-V", "Fit", "Odyssey", "HR-V"],
    specialties: ["Fuel Efficiency", "Compact Cars", "Family Vehicles", "Performance"],
    image: "/honda-cars-lineup.jpg",
  },
  {
    name: "Nissan",
    logo: "/nissan-logo.png",
    description: "Innovation leader in electric vehicles and performance cars",
    popularModels: ["Altima", "Sentra", "Rogue", "Pathfinder", "GT-R", "Leaf"],
    specialties: ["Electric Vehicles", "Performance Cars", "SUVs", "Innovation"],
    image: "/nissan-cars-lineup.jpg",
  },
  {
    name: "Mazda",
    logo: "/mazda-logo.png",
    description: "Driving pleasure with KODO design and SKYACTIV technology",
    popularModels: ["Mazda3", "Mazda6", "CX-5", "CX-9", "MX-5 Miata", "CX-30"],
    specialties: ["Sporty Design", "Driving Dynamics", "SKYACTIV Tech", "Roadsters"],
    image: "/mazda-cars-lineup.jpg",
  },
  {
    name: "Subaru",
    logo: "/subaru-logo.jpg",
    description: "All-wheel drive specialists with boxer engine technology",
    popularModels: ["Outback", "Forester", "Impreza", "WRX", "Crosstrek", "Legacy"],
    specialties: ["AWD Systems", "Boxer Engines", "Safety", "Off-Road Capability"],
    image: "/subaru-cars-lineup.jpg",
  },
  {
    name: "Mitsubishi",
    logo: "/mitsubishi-logo.jpg",
    description: "Pioneers in electric and plug-in hybrid technology",
    popularModels: ["Outlander", "Eclipse Cross", "Pajero", "Lancer", "Mirage", "L200"],
    specialties: ["PHEV Technology", "SUVs", "4WD Systems", "Durability"],
    image: "/mitsubishi-cars-lineup.jpg",
  },
  {
    name: "Lexus",
    logo: "/lexus-logo.jpg",
    description: "Toyota's luxury division offering premium vehicles",
    popularModels: ["ES", "RX", "NX", "LS", "LX", "IS"],
    specialties: ["Luxury", "Hybrid Luxury", "Premium SUVs", "Craftsmanship"],
    image: "/lexus-cars-lineup.jpg",
  },
  {
    name: "Suzuki",
    logo: "/suzuki-logo.png",
    description: "Compact car specialists with excellent fuel economy",
    popularModels: ["Swift", "Vitara", "Jimny", "Alto", "Baleno", "S-Cross"],
    specialties: ["Compact Cars", "Fuel Economy", "Kei Cars", "Affordability"],
    image: "/suzuki-cars-lineup.jpg",
  },
]

export default function CarsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-[#DC143C]/10 via-background to-background">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <Badge className="mb-4 bg-[#DC143C] text-white hover:bg-[#DC143C]/90">New & Used Japanese Cars</Badge>
              <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                Premium Japanese Vehicles
              </h1>
              <p className="mb-8 text-lg text-muted-foreground md:text-xl">
                Discover quality new and used cars from Japan's most trusted manufacturers. We source directly from
                Japanese auctions and dealerships to bring you the best vehicles at competitive prices.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-[#DC143C] hover:bg-[#DC143C]/90">
                  <Link href="/inquiry">Request a Quote</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/how-to-order">How It Works</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Japanese Cars */}
        <div className="border-y border-border bg-muted/30 py-12">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">Why Choose Japanese Cars?</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader>
                  <Shield className="mb-2 h-8 w-8 text-[#DC143C]" />
                  <CardTitle className="text-lg">Reliability</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Japanese cars are renowned worldwide for their exceptional build quality and longevity
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <TrendingUp className="mb-2 h-8 w-8 text-[#DC143C]" />
                  <CardTitle className="text-lg">Resale Value</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Maintain excellent resale value due to reputation for quality and durability
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <Car className="mb-2 h-8 w-8 text-[#DC143C]" />
                  <CardTitle className="text-lg">Fuel Efficiency</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Industry leaders in fuel economy and hybrid technology for lower running costs
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CheckCircle2 className="mb-2 h-8 w-8 text-[#DC143C]" />
                  <CardTitle className="text-lg">Advanced Tech</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Cutting-edge safety features and innovative technology as standard equipment
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Japanese Car Makers */}
        <div className="container mx-auto px-4 py-16">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">Japanese Car Manufacturers</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              We source vehicles from all major Japanese automakers, ensuring you get authentic, quality cars with full
              documentation and history
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {carMakers.map((maker) => (
              <Card key={maker.name} className="overflow-hidden transition-shadow hover:shadow-lg">
                <div className="relative h-48 w-full overflow-hidden bg-muted">
                  <Image
                    src={maker.image || "/placeholder.svg"}
                    alt={`${maker.name} vehicles`}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 overflow-hidden rounded-lg bg-white p-2">
                      <Image
                        src={maker.logo || "/placeholder.svg"}
                        alt={`${maker.name} logo`}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{maker.name}</CardTitle>
                      <CardDescription>{maker.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="mb-2 font-semibold">Popular Models:</h4>
                    <div className="flex flex-wrap gap-2">
                      {maker.popularModels.map((model) => (
                        <Badge key={model} variant="secondary">
                          {model}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="mb-2 font-semibold">Specialties:</h4>
                    <div className="flex flex-wrap gap-2">
                      {maker.specialties.map((specialty) => (
                        <Badge key={specialty} variant="outline" className="border-[#DC143C] text-[#DC143C]">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button asChild className="w-full bg-[#DC143C] hover:bg-[#DC143C]/90">
                    <Link href={`/inquiry?maker=${maker.name}`}>Inquire About {maker.name}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-[#DC143C] to-[#A00F2E] py-16 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Ready to Find Your Perfect Japanese Car?</h2>
            <p className="mb-8 text-lg opacity-90">
              Contact us today for personalized assistance in finding and importing your ideal vehicle from Japan
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" variant="secondary">
                <Link href="/inquiry">Request a Quote</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 bg-transparent"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
