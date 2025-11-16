"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/design-mode/Mohnish%20Trading%20Logo%20-%20Corporate%20Aesthetic%20%283%29(1).png"
            alt="Mohnish Trading"
            width={1000}
            height={500}
            className="h-16 w-auto md:h-20"
            priority
          />
          <div className="hidden flex-col sm:flex">
            <span className="text-lg font-bold leading-tight text-[#DC143C] md:text-xl">Mohnish</span>
            <span className="text-lg font-bold leading-tight text-[#2F2F2F] md:text-xl">Auto Electric Trading </span>
            <span className="text-lg font-bold leading-tight text-[#DC143C] md:text-xl">{""}</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/cars" className="text-sm font-medium transition-colors hover:text-primary">
            Cars
          </Link>
         {/*  <Link href="/catalog" className="text-sm font-medium transition-colors hover:text-primary">
            Parts Catalog
          </Link>
          <Link href="/news" className="text-sm font-medium transition-colors hover:text-primary">
            News
          </Link>*/}
          <Link href="/about" className="text-sm font-medium transition-colors hover:text-primary">
            About Us
          </Link>
          <Link href="/how-to-order" className="text-sm font-medium transition-colors hover:text-primary">
            How to Order
          </Link>
          <Link href="/shipping" className="text-sm font-medium transition-colors hover:text-primary">
            Shipping
          </Link>
          <Link href="/contact" className="text-sm font-medium transition-colors hover:text-primary">
            Contact
          </Link>
        </nav>

        {/* Language Selector & CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/inquiry">Request Quote</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-6">
            <Link
              href="/cars"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Cars
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/how-to-order"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              How to Order
            </Link>
            <Link
              href="/shipping"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shipping
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <div className="flex items-center gap-4 pt-4">
              
              <Button asChild className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/inquiry">Request Quote</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
