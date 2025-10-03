import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import PricingCard from "@/components/PricingCard";
import FeatureSection from "@/components/FeatureSection";
import DealCard from "@/components/DealCard";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wifi, Smartphone, Tv, Building2, Zap, Shield, Clock, Headphones, WifiIcon, TrendingUp, Radio, Globe, ShieldCheck, Server, Network, Cable } from "lucide-react";
import heroImage from '@assets/generated_images/Haitian_family_using_devices_fd6f8be7.png';
import fiberImage from '@assets/generated_images/Fiber_optic_cables_glowing_10bfe084.png';
import mobileImage from '@assets/generated_images/Smartphone_with_Haiti_landscape_d85a1e88.png';
import tvImage from '@assets/generated_images/Living_room_with_TV_f2ec6dfb.png';
import businessImage from '@assets/generated_images/Haiti_business_office_technology_0f0c8af8.png';
import routerImage from '@assets/generated_images/Modern_wireless_router_product_0e1d4d5c.png';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        badge="Offre Limitée"
        title="L'Internet le Plus Rapide en Haïti"
        subtitle="Jusqu'à 1 Gbps avec TV Télehaiti incluse. Installation gratuite avec paiement 3 mois d'avance."
        primaryCta={{
          label: "Voir les Plans",
          href: "/internet"
        }}
        secondaryCta={{
          label: "Vérifier Couverture",
          href: "/couverture"
        }}
        imageSrc={heroImage}
        imageAlt="Famille haïtienne utilisant internet Access Haiti"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Nos Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Solutions complètes pour tous vos besoins de connectivité
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              title="Internet Fibre"
              description="Vitesses jusqu'à 1 Gbps avec TV incluse. À partir de $50/mois."
              icon={Wifi}
              ctaLabel="Explorer"
              ctaHref="/internet"
              imageSrc={fiberImage}
              accentColor="primary"
            />
            <ServiceCard
              title="Mobile 4G LTE"
              description="Données illimitées avec couverture nationale. $39.99/mois."
              icon={Smartphone}
              ctaLabel="Explorer"
              ctaHref="/mobile"
              imageSrc={mobileImage}
              accentColor="chart-2"
            />
            <ServiceCard
              title="TV Télehaiti"
              description="175+ chaînes HD. Streaming partout. À partir de $5/mois."
              icon={Tv}
              ctaLabel="Explorer"
              ctaHref="/tv"
              imageSrc={tvImage}
              accentColor="chart-3"
            />
            <ServiceCard
              title="Solutions Affaires"
              description="IP fixes, caméras, réseaux privés et support dédié."
              icon={Building2}
              ctaLabel="Explorer"
              ctaHref="/affaires"
              imageSrc={businessImage}
              accentColor="primary"
            />
          </div>
        </div>
      </section>

      {/* Section: What Unlimited Really Means */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Ce que signifie vraiment illimité
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez un monde de données illimitées et de mobilité, WiFi illimité et couverture TV, sur des appareils illimités.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate" data-testid="card-unlimited-fiber">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Fibre & Backup</h3>
                <p className="text-muted-foreground">
                  Internet fibre ultra-rapide avec solution de secours pour une connectivité garantie.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-unlimited-mobility">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Mobilité</h3>
                <p className="text-muted-foreground">
                  Restez connecté partout en Haïti avec notre réseau 4G LTE national.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-unlimited-wifi">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-chart-3/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <WifiIcon className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">WiFi Avancé</h3>
                <p className="text-muted-foreground">
                  Couverture WiFi complète dans toute votre maison ou entreprise.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-unlimited-tv">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Tv className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">TV Partout</h3>
                <p className="text-muted-foreground">
                  Regardez vos émissions préférées sur n'importe quel appareil, n'importe où.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild data-testid="button-go-unlimited">
              <a href="https://wa.me/50939126000" target="_blank" rel="noopener noreferrer">
                Passer à l'Illimité
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Forfaits Populaires
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choisissez le plan parfait pour vos besoins
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard
              name="Fibre 100 Mbps"
              price="50"
              features={[
                "Internet 100 Mbps",
                "TV Télehaiti incluse (175+ chaînes HD)",
                "WiFi de base gratuit",
                "Données illimitées",
                "Installation gratuite*"
              ]}
              ctaLabel="Choisir ce plan"
              ctaHref="https://wa.me/50939126000"
            />
            <PricingCard
              name="All-Access"
              price="69"
              badge="Plus Populaire"
              highlighted
              features={[
                "Internet Fibre rapide",
                "Mobile 4G LTE illimité",
                "175+ chaînes TV HD",
                "Économisez 50% sur 3e service",
                "Support VIP"
              ]}
              ctaLabel="Choisir ce plan"
              ctaHref="https://wa.me/50939126000"
            />
            <PricingCard
              name="Mobile 4G LTE"
              price="39.99"
              features={[
                "Données illimitées 4G LTE",
                "Jusqu'à 8 appareils connectés",
                "Vitesse upload 75 Mbps",
                "Batterie de secours intégrée",
                "Couverture nationale"
              ]}
              ctaLabel="Choisir ce plan"
              ctaHref="https://wa.me/50939126000"
            />
          </div>
        </div>
      </section>

      {/* Section: Access Haiti Prepaid */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-background to-chart-2/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Access Haiti Prépayé
              </h2>
              <p className="text-2xl text-primary font-bold mb-4">
                Le seul Internet Prépayé Illimité.
              </p>
              <p className="text-xl text-muted-foreground mb-4 italic">
                San kontra, san bòdwo, san pwoblèm.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                "Sans contrat, sans tracas, sans problème."
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild data-testid="button-prepaid-internet">
                  <a href="https://wa.me/50939126000" target="_blank" rel="noopener noreferrer">
                    Internet (Alèz)
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild data-testid="button-prepaid-tv">
                  <a href="https://wa.me/50939126000" target="_blank" rel="noopener noreferrer">
                    Telehaiti
                  </a>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <Radio className="w-10 h-10 text-primary mb-3" />
                  <h4 className="font-bold text-foreground mb-2">Aucun Contrat</h4>
                  <p className="text-sm text-muted-foreground">Payez quand vous voulez</p>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <Zap className="w-10 h-10 text-primary mb-3" />
                  <h4 className="font-bold text-foreground mb-2">Données Illimitées</h4>
                  <p className="text-sm text-muted-foreground">Pas de limite de consommation</p>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <WifiIcon className="w-10 h-10 text-primary mb-3" />
                  <h4 className="font-bold text-foreground mb-2">Installation Rapide</h4>
                  <p className="text-sm text-muted-foreground">Activé en quelques heures</p>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <Shield className="w-10 h-10 text-primary mb-3" />
                  <h4 className="font-bold text-foreground mb-2">Flexible</h4>
                  <p className="text-sm text-muted-foreground">Arrêtez quand vous voulez</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <FeatureSection
        title="Pourquoi Choisir Access Haiti?"
        subtitle="La meilleure expérience internet et mobile en Haïti"
        features={[
          {
            icon: Zap,
            title: "Vitesses Ultra-Rapides",
            description: "Jusqu'à 1 Gbps de vitesse de téléchargement pour tous vos besoins."
          },
          {
            icon: Shield,
            title: "Réseau Fiable",
            description: "Infrastructure redondante avec surveillance proactive 24/7."
          },
          {
            icon: Clock,
            title: "Installation Rapide",
            description: "Installation gratuite sous 48h avec paiement anticipé de 3 mois."
          },
          {
            icon: Headphones,
            title: "Support VIP",
            description: "Équipe de support dédiée disponible pour vous aider."
          },
          {
            icon: WifiIcon,
            title: "Couverture Nationale",
            description: "4G LTE disponible partout en Haïti avec données illimitées."
          },
          {
            icon: TrendingUp,
            title: "Sans Contrat",
            description: "Aucun engagement à long terme. Annulez quand vous voulez."
          }
        ]}
      />

      {/* Section: Network Security Consultation */}
      <section className="py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Votre réseau est-il sécurisé ?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Planifiez une consultation gratuite avec notre expert en câblage et infrastructures réseau.
            </p>
            <Button size="lg" asChild data-testid="button-contact-expert">
              <a href="https://wa.me/50939126000" target="_blank" rel="noopener noreferrer">
                Contacter un Expert
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Section: Business Solutions */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Solutions Entreprise
            </h2>
            <p className="text-xl text-muted-foreground">
              Des services professionnels pour votre réussite
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate" data-testid="card-broadband">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Cable className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Connexion Haut Débit
                </h3>
                <p className="text-muted-foreground mb-6">
                  Découvrez un internet fibre ultra-rapide et fiable pour une connectivité sans faille.
                </p>
                <Button variant="outline" size="sm" asChild data-testid="button-learn-broadband">
                  <a href="https://wa.me/50939126000" target="_blank" rel="noopener noreferrer">
                    En savoir plus
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-business-continuity">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-chart-2/10 rounded-full flex items-center justify-center mb-4">
                  <ShieldCheck className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Continuité des Activités
                </h3>
                <p className="text-muted-foreground mb-6">
                  Assurez des opérations sans interruption et minimisez les temps d'arrêt avec nos solutions robustes.
                </p>
                <Button variant="outline" size="sm" asChild data-testid="button-learn-continuity">
                  <a href="https://wa.me/50939126000" target="_blank" rel="noopener noreferrer">
                    En savoir plus
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-managed-it">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-chart-3/10 rounded-full flex items-center justify-center mb-4">
                  <Server className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Services IT Gérés
                </h3>
                <p className="text-muted-foreground mb-6">
                  Maximisez l'efficacité et minimisez les problèmes IT avec nos solutions gérées par des experts.
                </p>
                <Button variant="outline" size="sm" asChild data-testid="button-learn-managed-it">
                  <a href="https://wa.me/50939126000" target="_blank" rel="noopener noreferrer">
                    En savoir plus
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-network-security">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Network className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Sécurité Réseau
                </h3>
                <p className="text-muted-foreground mb-6">
                  Protégez vos actifs numériques avec nos solutions de sécurité réseau robustes et complètes.
                </p>
                <Button variant="outline" size="sm" asChild data-testid="button-learn-security">
                  <a href="https://wa.me/50939126000" target="_blank" rel="noopener noreferrer">
                    En savoir plus
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Offres Spéciales
            </h2>
            <p className="text-xl text-muted-foreground">
              Profitez de nos promotions limitées
            </p>
          </div>
          
          <div className="space-y-6">
            <DealCard
              badge="Offre Limitée"
              title="Installation Gratuite"
              description="Obtenez l'installation gratuite de votre internet fibre avec un paiement anticipé de 3 mois. Économisez jusqu'à $100."
              ctaLabel="Profiter de l'offre"
              ctaHref="https://wa.me/50939126000"
              imageSrc={routerImage}
            />
            <DealCard
              badge="Économisez Gros"
              title="Payez 6 Mois, Obtenez 1 Mois Gratuit"
              description="Économisez l'équivalent d'un mois complet en payant 6 mois d'avance. Valable sur tous nos plans internet et mobile."
              ctaLabel="En savoir plus"
              ctaHref="https://wa.me/50939126000"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
