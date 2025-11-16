"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

// Sample product data
const sampleProducts = [
  {
    id: "1",
    name: "Toyota Corolla Engine 1.8L",
    partNumber: "1ZZ-FE-2015",
    category: "Car Parts",
    brand: "Toyota",
    condition: "Used",
    price: 1250,
    image: "/car-engine.jpg",
    inStock: true,
  },
  {
    id: "2",
    name: "Honda Civic Transmission",
    partNumber: "M5HA-2018",
    category: "Car Parts",
    brand: "Honda",
    condition: "Refurbished",
    price: 890,
    image: "/transmission-mechanism.png",
    inStock: true,
  },
  {
    id: "3",
    name: "Nissan Navara Front Bumper",
    partNumber: "NV-FB-2020",
    category: "Truck Parts",
    brand: "Nissan",
    condition: "New",
    price: 450,
    image: "/truck-bumper.jpg",
    inStock: true,
  },
  {
    id: "4",
    name: "Mitsubishi Excavator Hydraulic Pump",
    partNumber: "ME-HP-2019",
    category: "Heavy Equipment",
    brand: "Mitsubishi",
    condition: "Used",
    price: 3200,
    image: "/hydraulic-pump-diagram.png",
    inStock: true,
  },
  {
    id: "5",
    name: "Mazda RX-7 Turbocharger",
    partNumber: "13B-REW-TC",
    category: "Car Parts",
    brand: "Mazda",
    condition: "Refurbished",
    price: 1850,
    image: "/turbocharger-cutaway.png",
    inStock: false,
  },
  {
    id: "6",
    name: "Isuzu Truck Diesel Engine",
    partNumber: "4HK1-2017",
    category: "Truck Parts",
    brand: "Isuzu",
    condition: "Used",
    price: 4500,
    image: "/diesel-engine.jpg",
    inStock: true,
  },
  {
    id: "7",
    name: "Subaru WRX STI Intercooler",
    partNumber: "EJ25-IC-2016",
    category: "Car Parts",
    brand: "Subaru",
    condition: "New",
    price: 680,
    image: "/intercooler.jpg",
    inStock: true,
  },
  {
    id: "8",
    name: "Hino Truck Cabin Assembly",
    partNumber: "HN-CA-2019",
    category: "Truck Parts",
    brand: "Hino",
    condition: "Used",
    price: 2100,
    image: "/truck-cabin.jpg",
    inStock: true,
  },
]

export function CatalogGrid() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("relevance")

  return (
    <div className="space-y-6">
      {/* Search and Sort Bar */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by part name or number..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="relevance">Relevance</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="newest">Newest First</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">Showing {sampleProducts.length} results</div>

      {/* Products Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sampleProducts.map((product) => (
          <Card key={product.id} className="group overflow-hidden transition-shadow hover:shadow-lg">
            <CardHeader className="p-0">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
                {!product.inStock && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                    <Badge variant="secondary">Out of Stock</Badge>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <div className="mb-2 flex items-start justify-between gap-2">
                <Badge variant="outline" className="text-xs">
                  {product.condition}
                </Badge>
                <span className="text-xs text-muted-foreground">{product.brand}</span>
              </div>
              <h3 className="mb-1 line-clamp-2 text-balance font-semibold leading-tight">{product.name}</h3>
              <p className="mb-3 text-xs text-muted-foreground">Part #: {product.partNumber}</p>
              <div className="text-2xl font-bold text-primary">${product.price.toLocaleString()}</div>
            </CardContent>
            <CardFooter className="flex gap-2 p-4 pt-0">
              <Button asChild variant="outline" className="flex-1 bg-transparent">
                <Link href={`/catalog/${product.id}`}>View Details</Link>
              </Button>
              <Button asChild className="flex-1" disabled={!product.inStock}>
                <Link href={`/inquiry?part=${product.id}`}>
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Inquire
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
