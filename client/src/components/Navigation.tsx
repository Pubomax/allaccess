import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { label: "Internet", path: "/internet" },
    { label: "Mobile", path: "/mobile" },
    { label: "TV", path: "/tv" },
    { label: "Affaires", path: "/affaires" },
    { label: "Forfaits", path: "/forfaits" },
    { label: "Promotions", path: "/promotions" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <span className="text-2xl font-black text-primary">
              ACCESS <span className="text-foreground">HAITI</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path} data-testid={`link-${item.label.toLowerCase()}`}>
                <span
                  className={`text-sm font-medium transition-colors hover-elevate px-3 py-2 rounded-md ${
                    location === item.path
                      ? "text-primary"
                      : "text-foreground"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Button variant="outline" size="sm" asChild data-testid="button-check-coverage">
              <Link href="/couverture">Vérifier Couverture</Link>
            </Button>
            <Button variant="default" size="sm" asChild data-testid="button-contact">
              <Link href="/contact">
                <Phone className="w-4 h-4 mr-2" />
                2949-2929
              </Link>
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <span
                  className={`block py-2 text-base font-medium ${
                    location === item.path ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </span>
              </Link>
            ))}
            <div className="pt-4 space-y-2">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/couverture">Vérifier Couverture</Link>
              </Button>
              <Button variant="default" className="w-full" asChild>
                <Link href="/contact">
                  <Phone className="w-4 h-4 mr-2" />
                  Contactez-nous
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
