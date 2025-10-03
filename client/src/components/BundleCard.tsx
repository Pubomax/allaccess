import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Wifi, Tv, Shield, Users } from "lucide-react";
import { Link } from "wouter";

interface BundleCardProps {
  name: string;
  speed: string;
  channels: string;
  description: string;
  price: string;
  period?: string;
  features: string[];
  bestUsage: string[];
  bundleSavings: string[];
  badge?: string;
  highlighted?: boolean;
  whatsappUrl?: string;
}

export default function BundleCard({
  name,
  speed,
  channels,
  description,
  price,
  period = "/per month.",
  features,
  bestUsage,
  bundleSavings,
  badge,
  highlighted = false,
  whatsappUrl = "https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20parler%20%C3%A0%20un%20agent%20pour%20un%20bundle%20Internet%2BTV.",
}: BundleCardProps) {
  return (
    <Card
      className={`hover-elevate transition-all duration-300 relative ${
        highlighted ? "border-primary border-2" : ""
      }`}
      data-testid={`card-bundle-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground" data-testid="badge-bundle-popular">
            {badge}
          </Badge>
        </div>
      )}
      
      <CardHeader className="pb-6 pt-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="flex items-center gap-1 px-3 py-1 bg-primary/10 rounded-full">
            <Wifi className="w-4 h-4 text-primary" />
            <span className="text-sm font-bold text-primary">{speed}</span>
          </div>
          <div className="flex items-center gap-1 px-3 py-1 bg-chart-2/10 rounded-full">
            <Tv className="w-4 h-4 text-chart-2" />
            <span className="text-sm font-bold text-chart-2">{channels}</span>
          </div>
        </div>
        
        <h3 className="text-2xl font-bold text-foreground text-center mb-2" data-testid="text-bundle-name">
          {name}
        </h3>
        
        <p className="text-muted-foreground text-center mb-4" data-testid="text-bundle-description">
          {description}
        </p>
        
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-5xl font-black text-primary" data-testid="text-bundle-price">
            ${price}
          </span>
          <span className="text-muted-foreground font-medium">{period}</span>
        </div>
        <p className="text-sm text-muted-foreground text-center mt-2">TCA not included.</p>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <div className="w-1 h-4 bg-primary rounded-full" />
            Plan features
          </div>
          <div className="space-y-2 pl-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-chart-3 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <div className="w-1 h-4 bg-chart-2 rounded-full" />
            Best usage
          </div>
          <div className="space-y-2 pl-3">
            {bestUsage.map((usage, index) => (
              <div key={index} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-chart-3 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-foreground">{usage}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <div className="w-1 h-4 bg-chart-4 rounded-full" />
            Bundle saving
          </div>
          <div className="space-y-2 pl-3">
            {bundleSavings.map((saving, index) => (
              <div key={index} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-chart-4 mt-0.5 flex-shrink-0" />
                <span className="text-sm font-bold text-chart-4">{saving}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-6 gap-3 flex-wrap">
        <Button
          variant={highlighted ? "default" : "outline"}
          className="flex-1"
          size="lg"
          asChild
          data-testid="button-talk-to-agent"
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Parler à un agent</a>
        </Button>
      </CardFooter>
    </Card>
  );
}
