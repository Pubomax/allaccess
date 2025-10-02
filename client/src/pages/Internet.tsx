import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PricingCard from "@/components/PricingCard";
import CoverageChecker from "@/components/CoverageChecker";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Shield, Tv, Wifi } from "lucide-react";
import fiberImage from '@assets/generated_images/Fiber_optic_cables_glowing_10bfe084.png';

export default function Internet() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        title="Internet Fibre Ultra-Rapide"
        subtitle="Vitesses jusqu'à 1 Gbps. TV Télehaiti incluse dans tous les plans. Installation gratuite disponible."
        primaryCta={{
          label: "Voir les Plans",
          href: "#plans"
        }}
        secondaryCta={{
          label: "Vérifier Couverture",
          href: "#coverage"
        }}
        imageSrc={fiberImage}
        imageAlt="Câbles fibre optique Access Haiti"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Jusqu'à 1 Gbps</h3>
                <p className="text-sm text-muted-foreground">Vitesses ultra-rapides pour toute la famille</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mx-auto mb-4">
                  <Tv className="w-6 h-6 text-chart-3" />
                </div>
                <h3 className="font-bold text-lg mb-2">TV Incluse</h3>
                <p className="text-sm text-muted-foreground">175+ chaînes HD avec tous les plans</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <Wifi className="w-6 h-6 text-chart-2" />
                </div>
                <h3 className="font-bold text-lg mb-2">WiFi Gratuit</h3>
                <p className="text-sm text-muted-foreground">Routeur WiFi de base inclus</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Données Illimitées</h3>
                <p className="text-sm text-muted-foreground">Aucune limite de téléchargement</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="plans" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Plans Internet Fibre
            </h2>
            <p className="text-xl text-muted-foreground">
              Tous les plans incluent TV Télehaiti et WiFi gratuit
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <PricingCard
              name="Fibre 100 Mbps"
              price="50"
              features={[
                "100 Mbps téléchargement",
                "TV Télehaiti (175+ chaînes)",
                "WiFi de base",
                "Données illimitées",
                "Support standard"
              ]}
              ctaLabel="Commander"
              ctaHref="/contact"
            />
            <PricingCard
              name="Fibre 300 Mbps"
              price="75"
              badge="Recommandé"
              highlighted
              features={[
                "300 Mbps téléchargement",
                "TV Télehaiti Premium",
                "WiFi avancé",
                "Données illimitées",
                "Support prioritaire"
              ]}
              ctaLabel="Commander"
              ctaHref="/contact"
            />
            <PricingCard
              name="Fibre 500 Mbps"
              price="100"
              features={[
                "500 Mbps téléchargement",
                "TV Télehaiti Premium",
                "WiFi haute performance",
                "Données illimitées",
                "Support VIP"
              ]}
              ctaLabel="Commander"
              ctaHref="/contact"
            />
            <PricingCard
              name="Fibre 1 Gbps"
              price="150"
              features={[
                "1 Gbps téléchargement",
                "TV Télehaiti Premium",
                "WiFi mesh inclus",
                "Données illimitées",
                "Support VIP 24/7"
              ]}
              ctaLabel="Commander"
              ctaHref="/contact"
            />
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              * Installation gratuite avec paiement de 3 mois d'avance. Payez 6 mois, obtenez 1 mois gratuit. Payez 12 mois, obtenez 2 mois gratuits.
            </p>
          </div>
        </div>
      </section>

      <section id="coverage" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <CoverageChecker />
        </div>
      </section>

      <Footer />
    </div>
  );
}
