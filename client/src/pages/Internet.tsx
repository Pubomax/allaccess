import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PricingCard from "@/components/PricingCard";
import CoverageChecker from "@/components/CoverageChecker";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Shield, Tv, Wifi, Clock, Users, Award, HeadphonesIcon } from "lucide-react";
import fiberImage from '@assets/generated_images/Fiber_optic_cables_glowing_10bfe084.png';

export default function Internet() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        title="Internet Fibre Ultra-Rapide"
        subtitle="Vitesses jusqu'à 300 Mbps. TeleHaiti inclus dans tous les plans. Installation gratuite avec paiement de 3 mois d'avance."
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
                <h3 className="font-bold text-lg mb-2">Jusqu'à 300 Mbps</h3>
                <p className="text-sm text-muted-foreground">Vitesses ultra-rapides pour toute la famille</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mx-auto mb-4">
                  <Tv className="w-6 h-6 text-chart-3" />
                </div>
                <h3 className="font-bold text-lg mb-2">TeleHaiti Inclus</h3>
                <p className="text-sm text-muted-foreground">175+ chaînes HD avec tous les plans</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <Wifi className="w-6 h-6 text-chart-2" />
                </div>
                <h3 className="font-bold text-lg mb-2">Installation Gratuite</h3>
                <p className="text-sm text-muted-foreground">Avec paiement de 3 mois d'avance</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Données Illimitées</h3>
                <p className="text-sm text-muted-foreground">Aucune limite sur tous les plans</p>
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
              Tous les plans incluent TeleHaiti et données illimitées
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <PricingCard
              name="FiberBasic"
              price="54.55"
              features={[
                "Jusqu'à 12 Mbps téléchargement",
                "4 Mbps téléversement",
                "Internet de base uniquement",
                "TCA non inclus",
                "Données illimitées",
                "Support standard"
              ]}
              ctaLabel="Commander"
              ctaHref="/contact"
              data-testid="card-plan-fiberbasic"
            />
            <PricingCard
              name="Access for Starters"
              price="69.99"
              badge="Meilleure Valeur"
              highlighted
              features={[
                "Jusqu'à 15 Mbps téléchargement",
                "6 Mbps téléversement",
                "TeleHaiti GRATUIT inclus",
                "50% OFF sur 3e service",
                "Installation GRATUITE",
                "Support VIP",
                "Données illimitées"
              ]}
              ctaLabel="Commander"
              ctaHref="/contact"
              data-testid="card-plan-starters"
            />
            <PricingCard
              name="Mid-Tier 20-75 Mbps"
              price="Varie"
              features={[
                "20-75 Mbps téléchargement",
                "20-75 Mbps téléversement",
                "TeleHaiti Go/Flex/Best inclus",
                "Streaming 4K",
                "Support multi-appareils",
                "Données illimitées",
                "Support prioritaire"
              ]}
              ctaLabel="Commander"
              ctaHref="/contact"
              data-testid="card-plan-midtier"
            />
            <PricingCard
              name="Premium"
              price="Premium"
              features={[
                "Jusqu'à 300 Mbps téléchargement",
                "Jusqu'à 75 Mbps téléversement",
                "TeleHaiti Best inclus",
                "Streaming 4K/8K",
                "IoT & Maison intelligente",
                "Support VIP 24/7",
                "Données illimitées"
              ]}
              ctaLabel="Commander"
              ctaHref="/contact"
              data-testid="card-plan-premium"
            />
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              * Installation gratuite avec paiement de 3 mois d'avance. Payez 6 mois, obtenez 1 mois gratuit. Payez 12 mois, obtenez 2 mois gratuits. Prix excluent TCA (taxes de télécommunication).
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Avantages Exclusifs
            </h2>
            <p className="text-xl text-muted-foreground">
              Ce qui rend Access Haiti différent
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Installation Gratuite</h3>
                <p className="text-muted-foreground">
                  Profitez d'une installation gratuite lorsque vous payez 3 mois d'avance. Aucun frais caché.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-lg bg-chart-2/10 flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Bonus Paiement Anticipé</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Payez 6 mois → 1 mois gratuit</li>
                  <li>• Payez 12 mois → 2 mois gratuits</li>
                  <li>• Économisez jusqu'à 16%</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-lg bg-chart-3/10 flex items-center justify-center mb-6">
                  <HeadphonesIcon className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Support VIP</h3>
                <p className="text-muted-foreground">
                  Service client prioritaire disponible 24/7 pour tous les plans premium. Résolution rapide de problèmes.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">FiberGuard Protection</h3>
                <p className="text-muted-foreground mb-4">
                  Protection complète de votre équipement et service pour seulement <strong>$10/mois</strong>.
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Remplacement d'équipement</li>
                  <li>• Réparations prioritaires</li>
                  <li>• Support technique avancé</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-lg bg-chart-2/10 flex items-center justify-center mb-6">
                  <Tv className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="text-2xl font-bold mb-4">TeleHaiti Inclus</h3>
                <p className="text-muted-foreground">
                  175+ chaînes HD incluant sports, films, actualités et divertissement. Compatible 4K/8K sur les plans premium.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-lg bg-chart-3/10 flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Multi-Appareils</h3>
                <p className="text-muted-foreground">
                  Connectez tous vos appareils simultanément. Parfait pour les familles et les bureaux à domicile.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Cas d'Usage
            </h2>
            <p className="text-xl text-muted-foreground">
              Quel plan convient à vos besoins?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">FiberBasic - Usage Léger</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Navigation web basique</li>
                  <li>• Email</li>
                  <li>• Réseaux sociaux</li>
                  <li>• 1-2 appareils</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Access for Starters - Maison & Bureau</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Travail à distance</li>
                  <li>• Visioconférence</li>
                  <li>• Streaming HD</li>
                  <li>• Petite entreprise à domicile</li>
                  <li>• 3-5 appareils</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Premium - Usage Intensif</h3>
                <ul className="text-muted-foreground space-y-2">
                  <li>• Streaming 4K/8K</li>
                  <li>• Gaming en ligne</li>
                  <li>• Hébergement web</li>
                  <li>• Maison intelligente</li>
                  <li>• Analytique en temps réel</li>
                  <li>• 10+ appareils</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Alternative 4G LTE
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Pas de fibre dans votre région? Découvrez nos solutions 4G LTE avec hotspot à partir de <strong>$39.99/mois</strong>
          </p>
          <div className="bg-background rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold mb-4">Air Fiber - Solution de Secours</h3>
            <p className="text-muted-foreground mb-4">
              Profitez d'une solution de secours fiable avec <strong>3 mois gratuits</strong> à l'essai
            </p>
            <ul className="text-muted-foreground space-y-2 max-w-md mx-auto text-left">
              <li>• Jusqu'à 15 Mbps téléversement</li>
              <li>• Pas de limite de données</li>
              <li>• Activation instantanée</li>
              <li>• Support pour secours de fibre</li>
            </ul>
          </div>
          <a
            href="/mobile"
            className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
            data-testid="link-mobile-plans"
          >
            Voir les Plans Mobile 4G LTE
          </a>
        </div>
      </section>

      <section id="coverage" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <CoverageChecker />
        </div>
      </section>

      <Footer />
    </div>
  );
}
