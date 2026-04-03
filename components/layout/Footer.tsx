import Link from 'next/link'
import { NAV_LINKS } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">

          {/* Column 1: Logo + tagline */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg
                width="24"
                height="17"
                viewBox="0 0 28 20"
                fill="none"
                className="text-amber flex-shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M0 20L8 4L14 12L18 6L28 20H0Z"
                  fill="currentColor"
                  fillOpacity="0.9"
                />
              </svg>
              <span className="font-serif text-base text-white tracking-tight">
                Grand Teton E-Commerce
              </span>
            </div>
            <p className="font-sans text-sm text-stone tracking-widest uppercase mb-4">
              Focus. Reliability. Scale.
            </p>
            <p className="font-sans text-sm text-white/60 leading-relaxed">
              A boutique Shopify micro-agency helping ecommerce brands grow with disciplined strategy and senior-level execution.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="font-sans text-label font-semibold uppercase tracking-widest text-amber mb-6">
              Navigation
            </h3>
            <nav className="flex flex-col gap-3">
              <Link href="/" className="font-sans text-sm text-white/70 hover:text-white transition-colors">
                Home
              </Link>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-sans text-sm text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact + CTA */}
          <div>
            <h3 className="font-sans text-label font-semibold uppercase tracking-widest text-amber mb-6">
              Get In Touch
            </h3>
            {/* [TODO: replace with real contact email and phone] */}
            <p className="font-sans text-sm text-white/60 leading-relaxed mb-2">
              Based in East Idaho. Serving Shopify brands nationally.
            </p>
            <p className="font-sans text-sm text-white/60 mb-6">
              hello@grandtetonecommerce.com
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-sans text-sm font-medium text-amber hover:text-amber/80 transition-colors group"
            >
              Book a Discovery Call
              <span className="group-hover:translate-x-1 transition-transform duration-150">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-white/40">
            © 2026 Love Your Marketing LLC. All rights reserved.
          </p>
          <p className="font-sans text-xs text-white/30">
            Grand Teton E-Commerce is a DBA of Love Your Marketing LLC.
          </p>
        </div>
      </div>
    </footer>
  )
}
