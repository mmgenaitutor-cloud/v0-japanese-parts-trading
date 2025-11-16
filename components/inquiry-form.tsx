"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { submitInquiry } from "@/app/actions/submit-inquiry"

const CAR_MAKERS = [
  "Toyota",
  "Honda",
  "Nissan",
  "Mazda",
  "Mitsubishi",
  "Subaru",
  "Suzuki",
  "Daihatsu",
  "Isuzu",
  "Lexus",
  "Infiniti",
  "Acura",
  "Mercedes-Benz",
  "BMW",
  "Audi",
  "Volkswagen",
  "Hyundai",
  "Kia",
  "Ford",
  "Chevrolet",
  "Other",
]

const CAR_MODELS: Record<string, string[]> = {
  Toyota: ["Corolla", "Camry", "RAV4", "Prius", "Land Cruiser", "Hilux", "Yaris", "Avalon", "Highlander", "4Runner"],
  Honda: ["Civic", "Accord", "CR-V", "Fit", "HR-V", "Pilot", "Odyssey", "City", "Jazz", "Insight"],
  Nissan: ["Altima", "Sentra", "Maxima", "Rogue", "Pathfinder", "Murano", "Frontier", "Titan", "Leaf", "GT-R"],
  Mazda: ["Mazda3", "Mazda6", "CX-3", "CX-5", "CX-9", "MX-5 Miata", "CX-30", "CX-50"],
  Mitsubishi: ["Outlander", "Eclipse Cross", "Pajero", "Lancer", "Mirage", "ASX", "Triton"],
  Subaru: ["Impreza", "Legacy", "Outback", "Forester", "Crosstrek", "WRX", "BRZ", "Ascent"],
  Suzuki: ["Swift", "Baleno", "Vitara", "Jimny", "Alto", "S-Cross", "Celerio", "Ignis"],
  Daihatsu: ["Mira", "Tanto", "Move", "Rocky", "Cast", "Atrai", "Copen", "Thor"],
  Isuzu: ["D-Max", "MU-X", "Trooper", "Elf", "Giga", "Rodeo", "VehiCROSS"],
  Lexus: ["IS", "ES", "GS", "LS", "NX", "RX", "GX", "LX", "UX", "RC"],
  Infiniti: ["Q50", "Q60", "Q70", "QX50", "QX55", "QX60", "QX70", "QX80"],
  Acura: ["ILX", "TLX", "RLX", "RDX", "MDX", "Integra", "ZDX"],
  "Mercedes-Benz": ["A-Class", "C-Class", "E-Class", "S-Class", "CLA", "GLA", "GLC", "GLE", "GLS", "EQC"],
  BMW: [
    "1 Series",
    "2 Series",
    "3 Series",
    "4 Series",
    "5 Series",
    "7 Series",
    "X1",
    "X3",
    "X5",
    "X7",
    "Z4",
    "i4",
    "iX",
  ],
  Audi: ["A1", "A3", "A4", "A6", "A8", "Q2", "Q3", "Q5", "Q7", "Q8", "e-tron"],
  Volkswagen: ["Polo", "Golf", "Passat", "Jetta", "Tiguan", "Touareg", "Atlas", "ID.4"],
  Hyundai: ["Elantra", "Sonata", "Accent", "Tucson", "Santa Fe", "Kona", "Venue", "Palisade", "Ioniq 5"],
  Kia: ["Rio", "Forte", "Ceed", "Soul", "Sportage", "Seltos", "Sorento", "Telluride", "Stinger", "EV6"],
  Ford: ["Fiesta", "Focus", "Fusion", "Mustang", "Escape", "Edge", "Explorer", "Bronco", "F-150", "Ranger"],
  Chevrolet: ["Spark", "Malibu", "Cruze", "Camaro", "Impala", "Equinox", "Traverse", "Tahoe", "Suburban", "Silverado"],
  Other: ["Please specify in message"],
}

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "New Zealand",
  "Germany",
  "France",
  "Italy",
  "Spain",
  "Netherlands",
  "Belgium",
  "Switzerland",
  "Austria",
  "Sweden",
  "Norway",
  "Denmark",
  "Finland",
  "Poland",
  "Czech Republic",
  "Russia",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "Singapore",
  "Malaysia",
  "Thailand",
  "Philippines",
  "Indonesia",
  "Vietnam",
  "South Korea",
  "Taiwan",
  "Hong Kong",
  "China",
  "India",
  "Pakistan",
  "Bangladesh",
  "Sri Lanka",
  "South Africa",
  "Kenya",
  "Nigeria",
  "Egypt",
  "Morocco",
  "Brazil",
  "Argentina",
  "Chile",
  "Mexico",
  "Colombia",
  "Peru",
  "Other",
]

const CURRENT_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: 10 }, (_, i) => (CURRENT_YEAR - i).toString())

export function InquiryForm() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    customerType: "",
    company: "",
    companyDetails: "",
    country: "",
    category: "",
    makers: [] as string[],
    models: [] as string[],
    years: [] as string[],
    partName: "",
    partNumber: "",
    quantity: "",
    condition: "",
    otherDetails: "",
    message: "",
    budget: [1000],
    newsletter: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      let inquiryData: any = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        customerType: formData.customerType,
        company: formData.customerType === "company" ? formData.company : undefined,
        companyDetails: formData.customerType === "company" ? formData.companyDetails : undefined,
        country: formData.country,
        category: formData.category,
        budget: formData.budget[0],
      }

      if (formData.category === "car") {
        inquiryData = {
          ...inquiryData,
          makers: formData.makers,
          models: formData.models,
          years: formData.years,
          message: formData.message || undefined,
        }
      } else if (formData.category === "spare") {
        inquiryData = {
          ...inquiryData,
          partName: formData.partName,
          partNumber: formData.partNumber || undefined,
          quantity: Number.parseInt(formData.quantity),
          condition: formData.condition || undefined,
          message: formData.message || undefined,
        }
      } else if (formData.category === "other") {
        inquiryData = {
          ...inquiryData,
          otherDetails: formData.otherDetails,
          message: formData.message || undefined,
        }
      }

      const result = await submitInquiry(inquiryData)

      if (!result.success) {
        throw new Error(result.error)
      }

      console.log("[v0] Inquiry submitted successfully:", result.data)

      toast({
        title: "Inquiry Submitted Successfully! ✓",
        description: "We'll get back to you within 24 hours with a quote.",
        duration: 5000,
      })

      setFormData({
        name: "",
        email: "",
        phone: "",
        customerType: "",
        company: "",
        companyDetails: "",
        country: "",
        category: "",
        makers: [],
        models: [],
        years: [],
        partName: "",
        partNumber: "",
        quantity: "",
        condition: "",
        otherDetails: "",
        message: "",
        budget: [1000],
        newsletter: false,
      })
    } catch (error) {
      console.error("[v0] Error submitting inquiry:", error)
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your inquiry. Please try again.",
        variant: "destructive",
        duration: 5000,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string | boolean | string[] | number[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleMakerToggle = (maker: string) => {
    setFormData((prev) => {
      const newMakers = prev.makers.includes(maker) ? prev.makers.filter((m) => m !== maker) : [...prev.makers, maker]

      const validModels = prev.models.filter((model) => newMakers.some((m) => CAR_MODELS[m]?.includes(model)))

      return {
        ...prev,
        makers: newMakers,
        models: validModels,
      }
    })
  }

  const handleModelToggle = (model: string) => {
    setFormData((prev) => ({
      ...prev,
      models: prev.models.includes(model) ? prev.models.filter((m) => m !== model) : [...prev.models, model],
    }))
  }

  const handleYearToggle = (year: string) => {
    setFormData((prev) => ({
      ...prev,
      years: prev.years.includes(year) ? prev.years.filter((y) => y !== year) : [...prev.years, year],
    }))
  }

  const availableModels = formData.makers.flatMap((maker) => CAR_MODELS[maker] || [])

  const formatBudget = (value: number) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`
    if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`
    return `$${value}`
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Contact Information</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="+1 234 567 8900"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customerType">
                  Customer Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  required
                  value={formData.customerType}
                  onValueChange={(value) => handleChange("customerType", value)}
                >
                  <SelectTrigger id="customerType">
                    <SelectValue placeholder="Select customer type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="individual">Individual</SelectItem>
                    <SelectItem value="company">Company</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {formData.customerType === "company" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="company">
                      Company Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="company"
                      required
                      value={formData.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                      placeholder="ABC Motors Ltd."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="companyDetails">Company Details</Label>
                    <Input
                      id="companyDetails"
                      value={formData.companyDetails}
                      onChange={(e) => handleChange("companyDetails", e.target.value)}
                      placeholder="Business registration, tax ID, etc."
                    />
                  </div>
                </>
              )}
              <div className="space-y-2">
                <Label htmlFor="country">
                  Country <span className="text-destructive">*</span>
                </Label>
                <Select required value={formData.country} onValueChange={(value) => handleChange("country", value)}>
                  <SelectTrigger id="country">
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {COUNTRIES.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Category Selection */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Inquiry Type</h3>
            <div className="space-y-2">
              <Label htmlFor="category">
                Category <span className="text-destructive">*</span>
              </Label>
              <Select required value={formData.category} onValueChange={(value) => handleChange("category", value)}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="car">Car New/Used</SelectItem>
                  <SelectItem value="spare">Automobile Spare Parts</SelectItem>
                  <SelectItem value="other">Others</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Car Details */}
          {formData.category === "car" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Car Details</h3>
              {/* Maker Multi-Select */}
              <div className="space-y-2">
                <Label>
                  Maker(s) <span className="text-destructive">*</span>
                </Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                  {CAR_MAKERS.map((maker) => (
                    <div key={maker} className="flex items-center space-x-2">
                      <Checkbox
                        id={`maker-${maker}`}
                        checked={formData.makers.includes(maker)}
                        onCheckedChange={() => handleMakerToggle(maker)}
                      />
                      <Label htmlFor={`maker-${maker}`} className="cursor-pointer text-sm font-normal">
                        {maker}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Model Multi-Select */}
              {formData.makers.length > 0 && (
                <div className="space-y-2">
                  <Label>
                    Model(s) <span className="text-destructive">*</span>
                  </Label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                    {availableModels.map((model) => (
                      <div key={model} className="flex items-center space-x-2">
                        <Checkbox
                          id={`model-${model}`}
                          checked={formData.models.includes(model)}
                          onCheckedChange={() => handleModelToggle(model)}
                        />
                        <Label htmlFor={`model-${model}`} className="cursor-pointer text-sm font-normal">
                          {model}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Year Multi-Select */}
              <div className="space-y-2">
                <Label>
                  Year(s) <span className="text-destructive">*</span>
                </Label>
                <div className="grid grid-cols-5 gap-2">
                  {YEARS.map((year) => (
                    <div key={year} className="flex items-center space-x-2">
                      <Checkbox
                        id={`year-${year}`}
                        checked={formData.years.includes(year)}
                        onCheckedChange={() => handleYearToggle(year)}
                      />
                      <Label htmlFor={`year-${year}`} className="cursor-pointer text-sm font-normal">
                        {year}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Spare Parts Details */}
          {formData.category === "spare" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Spare Parts Details</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="partNumber">
                    Part Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="partNumber"
                    required
                    value={formData.partNumber}
                    onChange={(e) => handleChange("partNumber", e.target.value)}
                    placeholder="e.g., 1ZZ-FE-2015"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="partName">
                    Part Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="partName"
                    required
                    value={formData.partName}
                    onChange={(e) => handleChange("partName", e.target.value)}
                    placeholder="e.g., Engine, Transmission, Bumper"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="condition">
                    Preferred Condition <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    required
                    value={formData.condition}
                    onValueChange={(value) => handleChange("condition", value)}
                  >
                    <SelectTrigger id="condition">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="used">Used</SelectItem>
                      <SelectItem value="refurbished">Refurbished</SelectItem>
                      <SelectItem value="any">Any Condition</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quantity">
                    Quantity <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    required
                    value={formData.quantity}
                    onChange={(e) => handleChange("quantity", e.target.value)}
                    placeholder="1"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Other Inquiry Details */}
          {formData.category === "other" && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Other Inquiry Details</h3>
              <div className="space-y-2">
                <Label htmlFor="otherDetails">
                  Please describe your inquiry <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="otherDetails"
                  required
                  value={formData.otherDetails}
                  onChange={(e) => handleChange("otherDetails", e.target.value)}
                  placeholder="Please provide details about your inquiry..."
                  rows={6}
                />
              </div>
            </div>
          )}

          {/* Additional Details */}
          {formData.category && (
            <div className="space-y-2">
              <Label htmlFor="message">Additional Details</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
                placeholder="Any additional information or special requirements..."
                rows={4}
              />
            </div>
          )}
          {/* Budget */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Budget</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="budget">Budget Range</Label>
                <span className="text-lg font-semibold text-primary">{formatBudget(formData.budget[0])}</span>
              </div>
              <Slider
                id="budget"
                min={1}
                max={1000000}
                step={100}
                value={formData.budget}
                onValueChange={(value) => handleChange("budget", value)}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>$1</span>
                <span>$1M</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex items-center gap-2">
            <Checkbox
              id="newsletter"
              checked={formData.newsletter}
              onCheckedChange={(checked) => handleChange("newsletter", checked as boolean)}
            />
            <Label htmlFor="newsletter" className="cursor-pointer text-sm font-normal">
              Subscribe to our newsletter for updates and special offers
            </Label>
          </div>

          {/* Submit Button */}
          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting || !formData.category}>
            {isSubmitting ? "Submitting..." : "Submit Inquiry"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
