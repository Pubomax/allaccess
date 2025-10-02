import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  ctaLabel: string;
  ctaHref: string;
  imageSrc?: string;
  accentColor?: "primary" | "chart-2" | "chart-3";
}

export default function ServiceCard({
  title,
  description,
  icon: Icon,
  ctaLabel,
  ctaHref,
  imageSrc,
  accentColor = "primary",
}: ServiceCardProps) {
  const colorClasses = {
    primary: "bg-primary/10 text-primary",
    "chart-2": "bg-chart-2/10 text-chart-2",
    "chart-3": "bg-chart-3/10 text-chart-3",
  };

  return (
    <Card className="hover-elevate transition-all duration-300 overflow-hidden" data-testid={`card-service-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      {imageSrc && (
        <div className="h-48 overflow-hidden">
          <img
            src={imageSrc}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
      <CardContent className="p-6">
        <div className={`w-12 h-12 rounded-lg ${colorClasses[accentColor]} flex items-center justify-center mb-4`}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-3" data-testid="text-service-title">
          {title}
        </h3>
        <p className="text-muted-foreground mb-6 leading-relaxed" data-testid="text-service-description">
          {description}
        </p>
        <Button variant="outline" className="w-full" asChild data-testid="button-learn-more">
          <Link href={ctaHref}>{ctaLabel}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
