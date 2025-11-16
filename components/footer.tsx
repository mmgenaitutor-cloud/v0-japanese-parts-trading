import Link from "next/link"
import { Facebook, Instagram, Mail, Phone } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/design-mode/Mohnish%20Trading%20Logo%20-%20Corporate%20Aesthetic%20%283%29.png"
                alt="Mohnish Trading"
                width={1000}
                height={500}
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-sm text-secondary-foreground/80">
              Premium Japanese automotive and heavy equipment parts shipped worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/cars" className="text-secondary-foreground/80 hover:text-secondary-foreground">
                  Cars
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-secondary-foreground/80 hover:text-secondary-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/how-to-order" className="text-secondary-foreground/80 hover:text-secondary-foreground">
                  How to Order
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-secondary-foreground/80 hover:text-secondary-foreground">
                  Shipping
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary-foreground/80 hover:text-secondary-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a
                  href="mailto:info@japanparts.com"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground"
                >
                  admin@kizunapathways.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+817089028076" className="text-secondary-foreground/80 hover:text-secondary-foreground">
                  +81-7089028076
                </a>
              </li>
              <li className="flex gap-3 pt-2">
                <a
                  href="https://www.facebook.com/share/17ND82tEeB/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/japan_tamil_bros?igsh=MXdxZXlsbWEybzQ1OA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary-foreground/80 hover:text-secondary-foreground"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-secondary-foreground/20 pt-8 text-center text-sm text-secondary-foreground/60">
          <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
