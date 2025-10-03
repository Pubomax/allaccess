import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, CheckCircle, XCircle } from "lucide-react";
import { Link } from "wouter";

const coverageAreas = {
  fiber: [
    "delmas",
    "pétion-ville",
    "petionville",
    "petion ville",
    "tabarre",
    "port-au-prince",
    "carrefour",
    "croix-des-bouquets",
    "kenscoff",
    "thomassin"
  ],
  mobile: [
    "port-au-prince",
    "cap-haïtien",
    "cap-haitien",
    "cap haitien",
    "gonaïves",
    "gonaives",
    "jacmel",
    "les cayes",
    "jérémie",
    "jeremie",
    "saint-marc",
    "saint marc",
    "hinche",
    "delmas",
    "pétion-ville",
    "petionville",
    "carrefour"
  ]
};

export default function CoverageChecker() {
  const [address, setAddress] = useState("");
  const [result, setResult] = useState<"fiber" | "mobile-only" | "none" | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkCoverage = (address: string): "fiber" | "mobile-only" | "none" => {
    const normalizedAddress = address.toLowerCase().trim();
    
    const hasFiber = coverageAreas.fiber.some(area => 
      normalizedAddress.includes(area)
    );
    
    if (hasFiber) {
      return "fiber";
    }
    
    const hasMobile = coverageAreas.mobile.some(area => 
      normalizedAddress.includes(area)
    );
    
    if (hasMobile) {
      return "mobile-only";
    }
    
    return "none";
  };

  const handleCheck = () => {
    setIsChecking(true);
    setTimeout(() => {
      const coverage = checkCoverage(address);
      setResult(coverage);
      setIsChecking(false);
    }, 800);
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
              result === "fiber"
                ? "bg-chart-3/10 border border-chart-3/20"
                : result === "mobile-only"
                ? "bg-chart-2/10 border border-chart-2/20"
                : "bg-muted border border-border"
            }`}
            data-testid={`result-${result}`}
          >
            {result === "fiber" ? (
              <>
                <CheckCircle className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">
                    Fibre Disponible!
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Notre <strong>Internet Fibre</strong> est disponible à votre adresse. Découvrez nos plans avec vitesses ultra-rapides.
                  </p>
                  <div className="flex gap-2">
                    <Button variant="default" asChild data-testid="button-view-plans">
                      <Link href="/internet">Voir les Plans</Link>
                    </Button>
                    <Button variant="outline" asChild data-testid="button-contact">
                      <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20en%20savoir%20plus%20sur%20vos%20plans%20Internet%20Fibre%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Contactez-nous</a>
                    </Button>
                  </div>
                </div>
              </>
            ) : result === "mobile-only" ? (
              <>
                <CheckCircle className="w-6 h-6 text-chart-2 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">
                    Mobile 4G LTE Disponible
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    La fibre n'est pas encore disponible à votre adresse, mais notre <strong>4G LTE</strong> l'est! Couverture nationale avec données illimitées à partir de $39.99/mois.
                  </p>
                  <div className="flex gap-2">
                    <Button variant="default" asChild data-testid="button-view-mobile">
                      <Link href="/mobile">Explorer Mobile 4G LTE</Link>
                    </Button>
                    <Button variant="outline" asChild data-testid="button-contact-mobile">
                      <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20%C3%AAtre%20notifi%C3%A9(e)%20quand%20la%20fibre%20sera%20disponible%20dans%20ma%20zone." target="_blank" rel="noopener noreferrer">Être Notifié (Fibre)</a>
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <XCircle className="w-6 h-6 text-muted-foreground flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">
                    Service Non Disponible
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Nos services ne sont pas encore disponibles dans cette zone. Nous étendons constamment notre couverture. Contactez-nous pour être notifié quand nous arriverons dans votre quartier.
                  </p>
                  <Button variant="default" asChild data-testid="button-contact-notify">
                    <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20%C3%AAtre%20notifi%C3%A9(e)%20quand%20la%20couverture%20sera%20disponible%20dans%20ma%20zone." target="_blank" rel="noopener noreferrer">Me Notifier</a>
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
