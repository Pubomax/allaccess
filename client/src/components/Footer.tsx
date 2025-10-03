import { Link } from "wouter";
import { Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  
  const footerLinks = {
    services: [
      { label: t('footer.internet_fiber'), href: "/internet" },
      { label: t('footer.mobile_4g'), href: "/mobile" },
      { label: t('footer.tv_telehaiti'), href: "/tv" },
      { label: t('footer.business_solutions'), href: "/affaires" },
    ],
    support: [
      { label: t('footer.check_coverage'), href: "/couverture" },
      { label: t('nav.contact'), href: "/contact" },
      { label: t('nav.support'), href: "/support" },
      { label: t('nav.faq'), href: "/faq" },
    ],
    company: [
      { label: t('footer.about'), href: "/about" },
      { label: t('footer.promotions'), href: "/promotions" },
      { label: t('footer.careers'), href: "/careers" },
      { label: t('footer.press'), href: "/press" },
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
              {t('footer.tagline')}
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
            <h4 className="font-bold text-foreground mb-4">{t('footer.services')}</h4>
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
            <h4 className="font-bold text-foreground mb-4">{t('footer.support')}</h4>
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
            <h4 className="font-bold text-foreground mb-4">{t('footer.company')}</h4>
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
              {t('footer.copyright')}
            </p>
            <div className="flex gap-6">
              <Link href="/privacy">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {t('footer.privacy')}
                </span>
              </Link>
              <Link href="/terms">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {t('footer.terms')}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
