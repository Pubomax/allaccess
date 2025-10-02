import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PricingCard from "@/components/PricingCard";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Signal, Battery, Users, MapPin } from "lucide-react";
import mobileImage from '@assets/generated_images/Smartphone_with_Haiti_landscape_d85a1e88.png';
import coverageMap from '@assets/generated_images/Haiti_coverage_map_visualization_0ac8ad4d.png';
import hotspotImage from '@assets/generated_images/Mobile_hotspot_device_0cf9dd43.png';

export default function Mobile() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        badge="Mobilité 4G LTE"
        title="Connexion Mobile Partout en Haïti"
        subtitle="Internet 4G LTE haute vitesse avec hotspot portable. Options intérieures et extérieures pour tous vos besoins."
        primaryCta={{
          label: "Voir les Plans",
          href: "#plans"
        }}
        secondaryCta={{
          label: "Contactez-Nous",
          href: "/contact"
        }}
        imageSrc={mobileImage}
        imageAlt="Mobile 4G LTE Access Haiti"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <Signal className="w-6 h-6 text-chart-2" />
                </div>
                <h3 className="font-bold text-lg mb-2">4G LTE</h3>
                <p className="text-sm text-muted-foreground">Upload jusqu'à 75 Mbps</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-chart-3" />
                </div>
                <h3 className="font-bold text-lg mb-2">8 Appareils</h3>
                <p className="text-sm text-muted-foreground">Connectez simultanément</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Battery className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Batterie Secours</h3>
                <p className="text-sm text-muted-foreground">Intégrée au hotspot</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-chart-2" />
                </div>
                <h3 className="font-bold text-lg mb-2">Nationale</h3>
                <p className="text-sm text-muted-foreground">Couverture partout en Haïti</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="plans" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Solutions 4G LTE
            </h2>
            <p className="text-xl text-muted-foreground">
              Choisissez la solution adaptée à vos besoins de mobilité
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard
              name="Basic Plus"
              price="Sur Devis"
              features={[
                "Connectivité 4G LTE",
                "Hotspot portable ou fixe",
                "Options intérieur/extérieur",
                "Selon votre localisation",
                "Installation professionnelle",
                "Support technique inclus"
              ]}
              ctaLabel="Obtenir un Devis"
              ctaHref="/contact"
            />
            <PricingCard
              name="Regular"
              price="Sur Devis"
              badge="Populaire"
              highlighted
              features={[
                "Vitesses améliorées",
                "Download/Upload optimisés",
                "Streaming & partage fichiers",
                "Options multiples d'appareils",
                "Inclut plan TéléHaiti",
                "Support prioritaire"
              ]}
              ctaLabel="Obtenir un Devis"
              ctaHref="/contact"
            />
            <PricingCard
              name="Mobility"
              price="Sur Devis"
              features={[
                "Mobilité totale",
                "Meilleure couverture réseau",
                "Connectivité en déplacement",
                "Hotspot jusqu'à 8 appareils",
                "Batterie longue durée",
                "Support VIP 24/7"
              ]}
              ctaLabel="Obtenir un Devis"
              ctaHref="/contact"
            />
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-2">
              <strong>Promotions:</strong> Payez 6 mois à l'avance = 1 mois gratuit | Payez 12 mois = 2 mois gratuits
            </p>
            <p className="text-sm text-muted-foreground">
              Contactez-nous pour obtenir un devis personnalisé selon votre localisation et vos besoins
            </p>
          </div>
        </div>
      </section>

      <section id="coverage" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Couverture Nationale 4G LTE
            </h2>
            <p className="text-xl text-muted-foreground">
              Réseau disponible dans tout Haïti
            </p>
          </div>
          
          <div className="rounded-lg overflow-hidden">
            <img
              src={coverageMap}
              alt="Carte de couverture 4G LTE Haiti"
              className="w-full h-auto"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Équipement Inclus</h3>
                <div className="flex gap-6">
                  <img
                    src={hotspotImage}
                    alt="Hotspot 4G LTE"
                    className="w-32 h-32 object-contain"
                  />
                  <div className="flex-1">
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Hotspot 4G LTE portable</li>
                      <li>• Batterie longue durée</li>
                      <li>• Chargeur inclus</li>
                      <li>• Manuel d'utilisation</li>
                      <li>• Support technique</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Options CPE</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p><strong>CPE Intérieur:</strong> Pour utilisation à domicile avec antenne optimisée</p>
                  <p><strong>CPE Extérieur:</strong> Installation extérieure pour signal maximum</p>
                  <p><strong>Air Fiber:</strong> Solution de secours avec 3 mois d'essai gratuit</p>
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
