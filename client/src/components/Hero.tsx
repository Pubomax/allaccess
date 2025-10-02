import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface HeroProps {
  title: string;
  subtitle: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  imageSrc?: string;
  imageAlt?: string;
  badge?: string;
}

export default function Hero({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  imageSrc,
  imageAlt,
  badge,
}: HeroProps) {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {imageSrc && (
        <div className="absolute inset-0">
          <img
            src={imageSrc}
            alt={imageAlt || ""}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        </div>
      )}
      {!imageSrc && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-chart-2/10" />
      )}

      <div className="relative max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="max-w-2xl">
          {badge && (
            <span className="inline-block bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-semibold mb-6" data-testid="text-hero-badge">
              {badge}
            </span>
          )}
          <h1 className="text-6xl lg:text-7xl font-black text-foreground mb-6 leading-tight" data-testid="text-hero-title">
            {title}
          </h1>
          <p className="text-xl lg:text-2xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-hero-subtitle">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="default" size="lg" className="text-lg" asChild data-testid="button-hero-primary">
              {primaryCta.href.startsWith('http') ? (
                <a href={primaryCta.href} target="_blank" rel="noopener noreferrer">{primaryCta.label}</a>
              ) : (
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              )}
            </Button>
            {secondaryCta && (
              <Button variant="outline" size="lg" className="text-lg backdrop-blur-sm bg-background/50" asChild data-testid="button-hero-secondary">
                {secondaryCta.href.startsWith('http') ? (
                  <a href={secondaryCta.href} target="_blank" rel="noopener noreferrer">{secondaryCta.label}</a>
                ) : (
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
