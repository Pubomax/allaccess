import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { Link } from "wouter";

interface PricingCardProps {
  name: string;
  price: string;
  subtitle?: string;
  period?: string;
  currency?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  badge?: string;
  highlighted?: boolean;
}

export default function PricingCard({
  name,
  price,
  subtitle,
  period = "/mois",
  currency = "$",
  features,
  ctaLabel,
  ctaHref,
  badge,
  highlighted = false,
}: PricingCardProps) {
  return (
    <Card
      className={`hover-elevate transition-all duration-300 relative ${
        highlighted ? "border-primary border-2" : ""
      }`}
      data-testid={`card-pricing-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground" data-testid="badge-pricing-popular">
            {badge}
          </Badge>
        </div>
      )}
      <CardHeader className="text-center pb-8 pt-8">
        <h3 className="text-2xl font-bold text-foreground mb-2" data-testid="text-plan-name">
          {name}
        </h3>
        {subtitle && (
          <p className="text-lg text-muted-foreground mb-2" data-testid="text-plan-subtitle">
            {subtitle}
          </p>
        )}
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-5xl font-black text-primary" data-testid="text-plan-price">
              {currency}{price}
            </span>
            <span className="text-muted-foreground font-medium">{period}</span>
          </div>
          <span className="text-sm text-muted-foreground">+ taxes</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-chart-3/20 flex items-center justify-center mt-0.5">
              <Check className="w-3 h-3 text-chart-3" />
            </div>
            <span className="text-base text-foreground" data-testid={`text-feature-${index}`}>
              {feature}
            </span>
          </div>
        ))}
      </CardContent>
      <CardFooter className="pt-6">
        <Button
          variant={highlighted ? "default" : "outline"}
          className="w-full"
          size="lg"
          asChild
          data-testid="button-select-plan"
        >
          {ctaHref.startsWith('http') ? (
            <a href={ctaHref} target="_blank" rel="noopener noreferrer">{ctaLabel}</a>
          ) : (
            <Link href={ctaHref}>{ctaLabel}</Link>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
