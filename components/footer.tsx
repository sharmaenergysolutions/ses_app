import Link from "next/link"
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from "@/components/icons"
import { siteConfig } from "@/lib/config"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { name: "Energy Procurement", href: "#services" },
      { name: "Risk Management", href: "#services" },
      { name: "Renewable Energy", href: "#services" },
      { name: "Decarbonisation", href: "#services" },
      { name: "Solar & Storage", href: "#services" },
      { name: "Energy Data Management", href: "#services" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Our Team", href: "/team" },
      { name: "Careers", href: "/careers" },
      { name: "News & Updates", href: "/blog" },
      { name: "Case Studies", href: "#projects" },
      { name: "Contact", href: "#contact" },
    ],
    resources: [
      { name: "Blog", href: "/blog" },
      { name: "White Papers", href: "/resources" },
      { name: "Industry Reports", href: "/resources" },
      { name: "Energy Calculator", href: "/calculator" },
      { name: "FAQ", href: "/faq" },
      { name: "Support", href: "/support" },
    ],
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">S</span>
                </div>
                <span className="font-serif text-xl font-bold">{siteConfig.name}</span>
              </Link>

              <p className="text-primary-foreground/80 mb-6 leading-relaxed">
                Empowering businesses with smarter energy solutions. Expert consulting services for energy procurement,
                renewable integration, and sustainability.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                <Link
                  href={siteConfig.links.linkedin}
                  className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors duration-200"
                >
                  <Linkedin className="h-5 w-5" />
                </Link>
                <Link
                  href={siteConfig.links.twitter}
                  className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors duration-200"
                >
                  <Twitter className="h-5 w-5" />
                </Link>
                <Link
                  href={siteConfig.links.facebook}
                  className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors duration-200"
                >
                  <Facebook className="h-5 w-5" />
                </Link>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-serif font-bold text-lg mb-6">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-serif font-bold text-lg mb-6">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-primary-foreground/80 hover:text-secondary transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-serif font-bold text-lg mb-6">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-primary-foreground/80 text-sm leading-relaxed">
                    {siteConfig.contact.address}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="text-primary-foreground/80">{siteConfig.contact.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="text-primary-foreground/80">{siteConfig.contact.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                href="/privacy"
                className="text-primary-foreground/60 hover:text-secondary transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-primary-foreground/60 hover:text-secondary transition-colors duration-200"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                className="text-primary-foreground/60 hover:text-secondary transition-colors duration-200"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
