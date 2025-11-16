import { Shield, Globe, Clock, Award } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "All parts inspected and verified for authenticity and condition",
  },
  {
    icon: Globe,
    title: "Worldwide Shipping",
    description: "Fast and reliable delivery",
  },
  {
    icon: Clock,
    title: "Quick Processing",
    description: "Orders are processed within the promised schedule.",
  },
  {
    icon: Award,
    title: "Expert Support",
    description: "Knowledgeable team ready to help with part identification",
  },
]

export function Features() {
  return (
    <section className="border-t border-border bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Why Choose JapanParts Global
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Your trusted partner for authentic Japanese automotive parts
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-pretty text-sm text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
