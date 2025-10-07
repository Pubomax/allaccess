import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, Globe, MapPin, Zap, Smartphone, Wifi, Package, Tv2, ChevronDown } from "lucide-react";
import logoPath from "@assets/ah_logo_1024-2_1759436179486.png";
import { useLanguage } from '@/contexts/LanguageContext';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const utilityLinksLeft = [
    { label: t('nav.personal'), path: "/" },
    { label: t('nav.business'), path: "/entreprise" },
    { label: t('nav.prepaid'), path: "/mobile" },
  ];

  const utilityLinksRight = [
    { label: t('nav.stores'), path: "/magasins", icon: MapPin },
  ];

  const mainNavItems = [
    { label: t('nav.internet'), path: "/internet" },
    { label: t('nav.television'), path: "/tv" },
    { label: t('nav.home_solutions'), path: "/solutions" },
    { label: t('nav.equipment'), path: "/equipements" },
  ];

  const mainNavActions = [
    { label: t('nav.tv_live'), path: "https://portal.telehaiti.net", variant: "default" as const, external: true },
    { label: t('nav.recharge'), path: "https://topup.accesshaiti.net", external: true },
  ];

  const supportMenuItems = [
    { label: t('nav.contact'), path: "/contact" },
    { label: t('nav.faq'), path: "/faq" },
    { label: t('nav.blog'), path: "/blog" },
  ];

  const iconNavItems = [
    { label: t('nav.unlimited'), path: "/illimite", icon: Zap },
    { label: t('nav.mobility'), path: "/mobile", icon: Smartphone },
    { label: t('nav.fixed_internet'), path: "/internet-fixe", icon: Wifi },
    { label: t('nav.bundle'), path: "/bundle", icon: Package },
    { label: t('nav.tele_haiti'), path: "https://telehaiti.ht", icon: Tv2, external: true },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background">
      {/* Row 1: Utility Bar */}
      <div className={`border-b border-border hidden lg:block transition-all duration-300 ${isScrolled ? 'max-h-0 overflow-hidden opacity-0' : 'max-h-20 opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-10">
            <div className="flex items-center gap-6">
              {utilityLinksLeft.map((item) => (
                <Link key={item.path} href={item.path} data-testid={`link-utility-${String(item.label).toLowerCase()}`}>
                  <span className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-6">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    data-testid="button-language-menu"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    {language === 'fr' ? 'FR' : 'EN'}
                    <ChevronDown className="w-3 h-3" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-32">
                  <DropdownMenuItem 
                    onClick={() => setLanguage('fr')}
                    className={language === 'fr' ? 'bg-accent' : ''}
                    data-testid="option-language-fr"
                  >
                    <span className="w-full cursor-pointer">Français</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setLanguage('en')}
                    className={language === 'en' ? 'bg-accent' : ''}
                    data-testid="option-language-en"
                  >
                    <span className="w-full cursor-pointer">English</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              {utilityLinksRight.map((item, idx) => (
                <Link key={`utility-right-${idx}`} href={item.path} data-testid={`link-utility-${String(item.label).toLowerCase().replace(/\s+/g, '-')}`}>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
                    <item.icon className="w-3.5 h-3.5" />
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Main Navigation */}
      <div className={`border-b border-border transition-all duration-300 ${isScrolled ? 'max-h-0 overflow-hidden opacity-0' : 'max-h-32 opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-24 py-2">
            {/* Logo */}
            <Link href="/" data-testid="link-home">
              <img
                src={logoPath}
                alt="Access Haiti"
                className="h-20 w-auto"
              />
            </Link>

            {/* Desktop Main Nav */}
            <div className="hidden lg:flex items-center gap-6">
              {mainNavItems.map((item) => (
                <Link key={item.path} href={item.path} data-testid={`link-${String(item.label).toLowerCase()}`}>
                  <span
                    className={`text-sm font-semibold transition-colors hover-elevate px-3 py-2 rounded-md ${
                      location === item.path ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {mainNavActions.map((item, idx) => (
                item.variant === "default" ? (
                  item.external ? (
                    <Button key={`action-${idx}`} variant="default" size="sm" asChild data-testid={`button-${String(item.label).toLowerCase().replace(/\s+/g, '-')}`}>
                      <a href={item.path} target="_blank" rel="noopener noreferrer">{item.label}</a>
                    </Button>
                  ) : (
                    <Button key={`action-${idx}`} variant="default" size="sm" asChild data-testid={`button-${String(item.label).toLowerCase().replace(/\s+/g, '-')}`}>
                      <Link href={item.path}>{item.label}</Link>
                    </Button>
                  )
                ) : (
                  <Link key={`action-${idx}`} href={item.path} data-testid={`link-${String(item.label).toLowerCase().replace(/\s+/g, '-')}`}>
                    <span className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                      {item.label}
                    </span>
                  </Link>
                )
              ))}
              
              {/* Support Dropdown Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-1" data-testid="button-support-menu">
                    <span className="text-sm font-medium">{t('nav.support')}</span>
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  {supportMenuItems.map((item) => (
                    <DropdownMenuItem key={item.path} asChild>
                      <Link href={item.path} data-testid={`link-support-${String(item.label).toLowerCase()}`}>
                        <span className="w-full cursor-pointer">{item.label}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile Menu Toggle */}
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
      </div>

      {/* Row 3: Icon Navigation */}
      <div className="border-b border-border hidden lg:block bg-card transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center gap-8 h-14">
            {iconNavItems.map((item, idx) => (
              item.external ? (
                <a 
                  key={`icon-nav-${idx}`} 
                  href={item.path} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  data-testid={`link-icon-${String(item.label).toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex flex-col items-center gap-1 hover-elevate px-3 py-1 rounded-md transition-colors text-muted-foreground">
                    <item.icon className="w-5 h-5" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </div>
                </a>
              ) : (
                <Link key={`icon-nav-${idx}`} href={item.path} data-testid={`link-icon-${String(item.label).toLowerCase().replace(/\s+/g, '-')}`}>
                  <div
                    className={`flex flex-col items-center gap-1 hover-elevate px-3 py-1 rounded-md transition-colors ${
                      location === item.path ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </div>
                </Link>
              )
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-6 py-4">
            {/* Utility Links Mobile */}
            <div className="mb-4 pb-4 border-b border-border">
              <p className="text-xs font-semibold text-muted-foreground mb-2">ACCÈS RAPIDE</p>
              <div className="space-y-2">
                {utilityLinksLeft.map((item, idx) => (
                  <Link key={`mobile-utility-${idx}`} href={item.path}>
                    <span
                      className="block py-1 text-sm font-medium text-foreground"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Main Nav Mobile */}
            <div className="mb-4 pb-4 border-b border-border">
              <p className="text-xs font-semibold text-muted-foreground mb-2">SERVICES</p>
              <div className="space-y-2">
                {mainNavItems.map((item) => (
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
              </div>
            </div>

            {/* Icon Nav Mobile */}
            <div className="mb-4 pb-4 border-b border-border">
              <p className="text-xs font-semibold text-muted-foreground mb-2">CATÉGORIES</p>
              <div className="grid grid-cols-3 gap-3">
                {iconNavItems.map((item, idx) => 
                  item.external ? (
                    <a 
                      key={`mobile-icon-${idx}`} 
                      href={item.path}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div
                        className="flex flex-col items-center gap-1 p-3 rounded-lg hover-elevate active-elevate-2"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <item.icon className="w-5 h-5" />
                        <span className="text-xs font-medium text-center">{item.label}</span>
                      </div>
                    </a>
                  ) : (
                    <Link key={`mobile-icon-${idx}`} href={item.path}>
                      <div
                        className="flex flex-col items-center gap-1 p-3 rounded-lg hover-elevate active-elevate-2"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <item.icon className="w-6 h-6 text-primary" />
                        <span className="text-xs font-medium text-center text-foreground">
                          {item.label}
                        </span>
                      </div>
                    </Link>
                  )
                )}
              </div>
            </div>

            {/* Support Links Mobile */}
            <div className="mb-4 pb-4 border-b border-border">
              <p className="text-xs font-semibold text-muted-foreground mb-2">SUPPORT</p>
              <div className="space-y-2">
                {supportMenuItems.map((item) => (
                  <Link key={item.path} href={item.path}>
                    <span
                      className="block py-1 text-sm font-medium text-foreground"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Actions Mobile */}
            <div className="space-y-2">
              <Button variant="default" className="w-full" asChild>
                <a href="https://topup.accesshaiti.net" target="_blank" rel="noopener noreferrer">{t('nav.recharge')}</a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
