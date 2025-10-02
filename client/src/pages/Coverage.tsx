import Navigation from "@/components/Navigation";
import CoverageChecker from "@/components/CoverageChecker";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import coverageMap from '@assets/generated_images/Haiti_coverage_map_visualization_0ac8ad4d.png';

export default function Coverage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-5xl lg:text-6xl font-black text-foreground mb-4">
              Vérifiez Votre Couverture
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez si nos services fibre ou 4G LTE sont disponibles à votre adresse
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <CoverageChecker />
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Carte de Couverture
            </h2>
            <p className="text-xl text-muted-foreground">
              Notre réseau fibre et 4G LTE à travers Haïti
            </p>
          </div>
          
          <div className="rounded-lg overflow-hidden mb-12">
            <img
              src={coverageMap}
              alt="Carte de couverture Access Haiti"
              className="w-full h-auto"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Couverture Fibre</h3>
                <div className="space-y-3 text-foreground">
                  <p className="font-semibold">Zones urbaines principales:</p>
                  <ul className="space-y-2 text-muted-foreground ml-4">
                    <li>• Port-au-Prince</li>
                    <li>• Pétion-Ville</li>
                    <li>• Delmas</li>
                    <li>• Carrefour</li>
                    <li>• Tabarre</li>
                    <li>• Cap-Haïtien (expansion)</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-4">
                    Expansion continue vers d'autres zones. Contactez-nous pour vérifier la disponibilité.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-chart-2">Couverture 4G LTE</h3>
                <div className="space-y-3 text-foreground">
                  <p className="font-semibold">Couverture nationale:</p>
                  <ul className="space-y-2 text-muted-foreground ml-4">
                    <li>• Toutes les zones urbaines</li>
                    <li>• Routes principales</li>
                    <li>• Zones rurales couvertes</li>
                    <li>• Côtes et régions touristiques</li>
                    <li>• Expansion continue</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-4">
                    Notre réseau 4G LTE offre une couverture étendue dans tout le pays avec des vitesses allant jusqu'à 75 Mbps.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
