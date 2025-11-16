"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { useState } from "react"

export function CatalogFilters() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedCondition, setSelectedCondition] = useState<string>("all")
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])

  const handleCategoryChange = (category: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, category])
    } else {
      setSelectedCategories(selectedCategories.filter((c) => c !== category))
    }
  }

  const handleBrandChange = (brand: string, checked: boolean) => {
    if (checked) {
      setSelectedBrands([...selectedBrands, brand])
    } else {
      setSelectedBrands(selectedBrands.filter((b) => b !== brand))
    }
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedCondition("all")
    setSelectedBrands([])
  }

  const hasActiveFilters = selectedCategories.length > 0 || selectedCondition !== "all" || selectedBrands.length > 0

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Filters</CardTitle>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="mr-1 h-4 w-4" />
            Clear
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Category Filter */}
        <div>
          <h3 className="mb-3 text-sm font-semibold">Category</h3>
          <div className="space-y-2">
            {["Car Parts", "Truck Parts", "Heavy Equipment", "Other Parts"].map((category) => (
              <div key={category} className="flex items-center gap-2">
                <Checkbox
                  id={category}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                />
                <Label htmlFor={category} className="cursor-pointer text-sm font-normal">
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Condition Filter */}
        <div>
          <h3 className="mb-3 text-sm font-semibold">Condition</h3>
          <RadioGroup value={selectedCondition} onValueChange={setSelectedCondition}>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="all" id="all" />
              <Label htmlFor="all" className="cursor-pointer text-sm font-normal">
                All
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="new" id="new" />
              <Label htmlFor="new" className="cursor-pointer text-sm font-normal">
                New
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="used" id="used" />
              <Label htmlFor="used" className="cursor-pointer text-sm font-normal">
                Used
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="refurbished" id="refurbished" />
              <Label htmlFor="refurbished" className="cursor-pointer text-sm font-normal">
                Refurbished
              </Label>
            </div>
          </RadioGroup>
        </div>

        <Separator />

        {/* Brand Filter */}
        <div>
          <h3 className="mb-3 text-sm font-semibold">Brand</h3>
          <div className="space-y-2">
            {["Toyota", "Honda", "Nissan", "Mitsubishi", "Mazda", "Subaru", "Isuzu", "Hino"].map((brand) => (
              <div key={brand} className="flex items-center gap-2">
                <Checkbox
                  id={brand}
                  checked={selectedBrands.includes(brand)}
                  onCheckedChange={(checked) => handleBrandChange(brand, checked as boolean)}
                />
                <Label htmlFor={brand} className="cursor-pointer text-sm font-normal">
                  {brand}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
