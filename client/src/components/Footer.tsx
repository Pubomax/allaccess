import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    services: [
      { label: "Fiber Internet", href: "/internet" },
      { label: "Mobile 4G LTE", href: "/mobile" },
      { label: "TV Télehaiti", href: "/tv" },
      { label: "Business Solutions", href: "/affaires" },
    ],
    support: [
      { label: "Check Coverage", href: "/couverture" },
      { label: "Contact", href: "/contact" },
      { label: "Support", href: "/support" },
      { label: "FAQ", href: "/faq" },
    ],
    company: [
      { label: "About", href: "/about" },
      { label: "Promotions", href: "/promotions" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
    ],
  };

  return (
    <footer className="bg-card border-t border-card-border mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-black text-primary mb-4">
              ACCESS <span className="text-foreground">HAITI</span>
            </h3>
            <p className="text-muted-foreground mb-6">
              The fastest fiber internet in Haiti. Connect to excellence.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span data-testid="text-phone">+509 2812-6000</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground">
                <Mail className="w-4 h-4 text-primary" />
                <span data-testid="text-email">info@accesshaiti.net</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-foreground">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span data-testid="text-address">
                  60 Rue Geffrard, Pétion-Ville, Haïti
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 Access Haiti. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Privacy
                </span>
              </Link>
              <Link href="/terms">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Terms
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
