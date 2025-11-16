import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare } from "lucide-react"
import Link from "next/link"

export default function FAQPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Page Header */}
        <div className="border-b border-border bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Frequently Asked Questions</h1>
            <p className="text-muted-foreground">Find answers to common questions about our products and services</p>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="mx-auto max-w-3xl">
            {/* General Questions */}
            <div className="mb-12">
              <h2 className="mb-6 text-2xl font-bold">General Questions</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="item-1" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    What types of parts do you sell?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    We specialize in Japanese automotive and heavy equipment parts, including engines, transmissions,
                    body parts, electrical components, and accessories for cars, trucks, and construction machinery. We
                    offer both new OEM and quality used parts.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    Are your parts genuine OEM or aftermarket?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    We primarily deal with genuine OEM parts sourced directly from Japan. Each part listing clearly
                    indicates whether it's new, used, or refurbished. All parts are inspected for authenticity and
                    quality before shipping.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    Can you source parts not listed in your catalog?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    Yes! Our catalog represents only a fraction of what we can source. If you need a specific part not
                    listed, submit an inquiry with the part details, and we'll do our best to locate it for you within
                    Japan's extensive parts market.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    Do you offer warranties on your parts?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    Warranty terms vary depending on the part type and condition. New parts typically come with
                    manufacturer warranties, while used parts are sold as-is but thoroughly inspected. Contact us for
                    specific warranty information on any part.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Ordering and Payment */}
            <div className="mb-12">
              <h2 className="mb-6 text-2xl font-bold">Ordering and Payment</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="item-5" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">How do I place an order?</AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    Browse our catalog and submit an inquiry form for the parts you need. We'll send you a detailed
                    quote within 24 hours. Once you approve the quote and make payment, we'll process and ship your
                    order.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-6" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    What payment methods do you accept?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    We accept bank transfers (wire transfer), PayPal, and major credit cards (Visa, Mastercard, AMEX).
                    For large orders, we can also arrange payment via Letter of Credit.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-7" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    How long does it take to receive a quote?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    We typically respond to all inquiries within 24 hours during business days. Complex requests or
                    hard-to-find parts may take slightly longer as we verify availability and pricing.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-8" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    Do you offer discounts for bulk orders?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    Yes, we offer competitive pricing for bulk orders and regular customers. Contact us with your
                    requirements, and we'll provide a customized quote with the best possible pricing.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Shipping and Delivery */}
            <div className="mb-12">
              <h2 className="mb-6 text-2xl font-bold">Shipping and Delivery</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="item-9" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    Do you ship internationally?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    Yes, we ship to over 100 countries worldwide. Shipping costs and delivery times vary by destination
                    and shipping method. We'll provide exact shipping costs in your quote.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-10" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    How long does shipping take?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    Delivery times depend on your location and chosen shipping method. Air freight typically takes 3-10
                    days, while sea freight takes 4-8 weeks. We provide tracking information for all shipments.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-11" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    Who pays for customs duties and taxes?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    Import duties, taxes, and customs clearance fees are the buyer's responsibility. These charges vary
                    by country and are not included in our quoted prices. We recommend checking with your local customs
                    office for specific rates.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-12" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    How are parts packaged for shipping?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    All parts are professionally packaged using appropriate materials to ensure safe transit. Fragile
                    items receive extra protection. Large items like engines are securely crated and palletized.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Returns and Support */}
            <div className="mb-12">
              <h2 className="mb-6 text-2xl font-bold">Returns and Support</h2>
              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="item-13" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    What is your return policy?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    Due to the nature of international shipping and used parts, returns are evaluated on a case-by-case
                    basis. If you receive a damaged or incorrect part, contact us immediately with photos and details.
                    We'll work with you to resolve the issue.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-14" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    What if the part doesn't fit my vehicle?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    We recommend verifying compatibility before ordering. Our team can help confirm if a part will fit
                    your specific vehicle. If you're unsure, provide your vehicle's VIN or detailed specifications when
                    submitting your inquiry.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-15" className="rounded-lg border border-border bg-card px-6">
                  <AccordionTrigger className="text-left hover:no-underline">
                    How can I contact customer support?
                  </AccordionTrigger>
                  <AccordionContent className="text-pretty text-muted-foreground">
                    You can reach us via email at info@japanparts.com or phone at +81-7089028076 during business hours
                    (Mon-Fri, 9:00 AM - 6:00 PM JST). We typically respond to emails within 24 hours.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Still Have Questions */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-8 text-center">
                <MessageSquare className="mx-auto mb-4 h-12 w-12 text-primary" />
                <h3 className="mb-2 text-xl font-semibold">Still Have Questions?</h3>
                <p className="mb-6 text-pretty text-muted-foreground">
                  Can't find the answer you're looking for? Our team is here to help.
                </p>
                <Button asChild size="lg">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
