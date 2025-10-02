import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

interface DealCardProps {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  badge?: string;
  imageSrc?: string;
}

export default function DealCard({
  title,
  description,
  ctaLabel,
  ctaHref,
  badge,
  imageSrc,
}: DealCardProps) {
  return (
    <Card className="hover-elevate transition-all duration-300 overflow-hidden" data-testid="card-deal">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row">
          {imageSrc && (
            <div className="md:w-1/3 h-48 md:h-auto">
              <img
                src={imageSrc}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="flex-1 p-6 flex flex-col justify-center">
            {badge && (
              <Badge className="bg-destructive text-destructive-foreground w-fit mb-3" data-testid="badge-deal">
                {badge}
              </Badge>
            )}
            <h3 className="text-2xl font-bold text-foreground mb-3" data-testid="text-deal-title">
              {title}
            </h3>
            <p className="text-muted-foreground mb-6" data-testid="text-deal-description">
              {description}
            </p>
            <div>
              <Button variant="default" asChild data-testid="button-claim-deal">
                <Link href={ctaHref}>{ctaLabel}</Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
