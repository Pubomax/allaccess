import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, CheckCircle, XCircle } from "lucide-react";

export default function CoverageChecker() {
  const [address, setAddress] = useState("");
  const [result, setResult] = useState<"available" | "unavailable" | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const handleCheck = () => {
    setIsChecking(true);
    // Simulate API call
    setTimeout(() => {
      // Random result for demo
      setResult(Math.random() > 0.3 ? "available" : "unavailable");
      setIsChecking(false);
    }, 1000);
  };

  return (
    <Card className="max-w-2xl mx-auto" data-testid="card-coverage-checker">
      <CardHeader>
        <h2 className="text-3xl font-bold text-center text-foreground" data-testid="text-coverage-title">
          Vérifiez Votre Couverture
        </h2>
        <p className="text-center text-muted-foreground mt-2">
          Entrez votre adresse pour voir si notre fibre est disponible
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Entrez votre adresse (ex: Delmas 18, Port-au-Prince)"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="pl-10"
              data-testid="input-address"
            />
          </div>
          <Button
            onClick={handleCheck}
            disabled={!address || isChecking}
            data-testid="button-check-coverage"
          >
            {isChecking ? "Vérification..." : "Vérifier"}
          </Button>
        </div>

        {result && (
          <div
            className={`p-6 rounded-lg flex items-start gap-4 ${
              result === "available"
                ? "bg-chart-3/10 border border-chart-3/20"
                : "bg-destructive/10 border border-destructive/20"
            }`}
            data-testid={`result-${result}`}
          >
            {result === "available" ? (
              <>
                <CheckCircle className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">
                    Excellente nouvelle!
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Notre fibre est disponible à votre adresse. Vous pouvez profiter de vitesses jusqu'à 1 Gbps.
                  </p>
                  <Button variant="default" data-testid="button-view-plans">
                    Voir les Plans
                  </Button>
                </div>
              </>
            ) : (
              <>
                <XCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">
                    Pas encore disponible
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    La fibre n'est pas encore disponible à votre adresse, mais notre 4G LTE l'est! Couverture nationale avec données illimitées.
                  </p>
                  <Button variant="outline" data-testid="button-view-mobile">
                    Explorer Mobile 4G LTE
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
