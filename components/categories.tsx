import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CarFront, Wrench, Drill, Boxes } from "lucide-react"

const categories = [
  {
    title: "Cars (new/used)",
    description: "Engines, transmissions, body parts, and accessories for Japanese cars",
    icon: CarFront,
    href: "/catalog?category=car",
    color: "text-primary",
  },
  {
    title: "Car/Truck Parts",
    description: "Commercial truck components, engines, and replacement parts",
    icon: Wrench,
    href: "/catalog?category=truck",
    color: "text-primary",
  },
  {
    title: "Heavy Equipment",
    description: "Excavators, bulldozers, cranes, and construction machinery parts",
    icon: Drill,
    href: "/catalog?category=heavy",
    color: "text-primary",
  },
  {
    title: "Other Parts",
    description: "Specialized components, accessories, and hard-to-find items",
    icon: Boxes,
    href: "/catalog?category=other",
    color: "text-primary",
  },
]

export function Categories() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl">What We Export </h2>
        </div>

        {/* Category Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Card key={category.title} className="group transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                    <Icon className={`h-6 w-6 ${category.color}`} />
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                  <CardDescription className="text-pretty">{category.description}</CardDescription>
                </CardHeader>
                {/* <CardContent>
                  <Button asChild variant="ghost" className="group-hover:text-primary">
                    <Link href={category.href}>
                      View Parts
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>*/}
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
