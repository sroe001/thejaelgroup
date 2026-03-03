import Link from 'next/link'
import { Mail, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900" style={{ paddingTop: '20px', color: '#000000' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <img
              src="/Images/logo.png"
              alt="The Jael Group"
              className="h-12 w-auto mb-4"
            />
            <p className="mb-4" style={{ color: '#000000' }}>
              Enjoyable, Effective, Simple
            </p>
            <p className="text-sm" style={{ color: '#000000' }}>
              Turning vision into measurable victories
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services" style={{ color: '#000000' }}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" style={{ color: '#000000' }}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/success" style={{ color: '#000000' }}>
                  Client Success
                </Link>
              </li>
              <li>
                <Link href="/contact" style={{ color: '#000000' }}>
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" style={{ color: '#000000' }}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" style={{ color: '#000000' }}>
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              <a
                href="https://www.linkedin.com/in/jalyn-q-roe-24b49410"
                style={{ color: '#000000' }}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://x.com/thejaelgroup"
                style={{ color: '#000000' }}
                aria-label="Twitter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="mailto:info@thejaelgroup.com"
                style={{ color: '#000000' }}
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm" style={{ color: '#000000' }}>
              Strategy & Business Advisor
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p style={{ color: '#000000' }}>&copy; {new Date().getFullYear()} The Jael Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}