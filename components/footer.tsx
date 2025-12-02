import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { NewsletterSignup } from "./newsletter-signup"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      {/* Newsletter section */}
      <div className="bg-secondary/50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
          <NewsletterSignup />
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-foreground">About OnlineKhabar</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted source for breaking news, insightful analysis, and comprehensive coverage of business,
              sports, entertainment, and more.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/category/news" className="text-muted-foreground hover:text-primary transition">
                  News
                </Link>
              </li>
              <li>
                <Link href="/category/business" className="text-muted-foreground hover:text-primary transition">
                  Business
                </Link>
              </li>
              <li>
                <Link href="/category/sports" className="text-muted-foreground hover:text-primary transition">
                  Sports
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/entertainment" className="text-muted-foreground hover:text-primary transition">
                  Entertainment
                </Link>
              </li>
              <li>
                <Link href="/category/technology" className="text-muted-foreground hover:text-primary transition">
                  Technology
                </Link>
              </li>
              <li>
                <Link href="/category/opinion" className="text-muted-foreground hover:text-primary transition">
                  Opinion
                </Link>
              </li>
              <li>
                <Link href="/category/world" className="text-muted-foreground hover:text-primary transition">
                  World
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@onlinekhabar.com" className="hover:text-primary transition">
                  info@onlinekhabar.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <a href="tel:+1234567890" className="hover:text-primary transition">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>New York, USA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div>&copy; 2025 OnlineKhabar. All rights reserved.</div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-primary transition">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
