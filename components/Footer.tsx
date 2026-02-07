import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Team BB</h3>
            <p className="text-sm text-primary-foreground/80 mb-6">
              Premium fitness supplements for serious athletes and fitness enthusiasts.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-accent transition"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-accent transition"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="hover:text-accent transition"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="hover:text-accent transition">
                  Shop Products
                </Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-accent transition">
                  Our Brands
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-accent transition">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Policies */}
          <div>
            <h4 className="font-bold text-lg mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Returns Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Get in Touch</h4>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3 items-start">
                <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>+91 (555) 123-4567</span>
              </div>
              <div className="flex gap-3 items-start">
                <Mail className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>support@teambb.com</span>
              </div>
              <div className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>123 Fitness St, Mumbai, India 400001</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          {/* Payment Methods */}
          <div className="mb-8">
            <h4 className="font-bold text-sm mb-4">Payment Methods</h4>
            <div className="flex gap-3 flex-wrap">
              <span className="bg-primary-foreground/10 px-3 py-1 rounded text-xs">
                Credit Card
              </span>
              <span className="bg-primary-foreground/10 px-3 py-1 rounded text-xs">
                Debit Card
              </span>
              <span className="bg-primary-foreground/10 px-3 py-1 rounded text-xs">
                UPI
              </span>
              <span className="bg-primary-foreground/10 px-3 py-1 rounded text-xs">
                Wallet
              </span>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/70">
            <p>
              © {currentYear} Team BB Supplements. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-accent transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-accent transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
