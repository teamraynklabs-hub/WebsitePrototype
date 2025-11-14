import Link from 'next/link'
import { Facebook, Instagram, Youtube, MapPin, Mail, Phone } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-mustard-50 to-mustard-100 border-t mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold gradient-warm bg-clip-text text-transparent mb-4">
              Mera Pind बल्ले बल्ले
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Empowering rural women through authentic handmade products. Every purchase supports village artisans.
            </p>
            <p className="text-xs text-gray-500 italic">
              Now Every Village Will Be Self Reliant
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-mustard-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-600 hover:text-mustard-600 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/story" className="text-gray-600 hover:text-mustard-600 transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-600 hover:text-mustard-600 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-mustard-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-mustard-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-600">Punjab, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-mustard-600 flex-shrink-0" />
                <a href="mailto:info@merapind.com" className="text-gray-600 hover:text-mustard-600 transition-colors">
                  info@merapind.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-mustard-600 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-gray-600 hover:text-mustard-600 transition-colors">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-mustard-500 text-white hover:bg-mustard-600 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-mustard-500 text-white hover:bg-mustard-600 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-mustard-500 text-white hover:bg-mustard-600 transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Join our community and stay updated with our latest products and stories.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-mustard-200">
          <p className="text-center text-sm text-gray-600">
            © {new Date().getFullYear()} Mera Pind Balle Balle. All rights reserved. | Made with ❤️ for rural empowerment
          </p>
        </div>
      </div>
    </footer>
  )
}
