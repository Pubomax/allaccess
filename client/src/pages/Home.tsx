import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import PricingCard from "@/components/PricingCard";
import FeatureSection from "@/components/FeatureSection";
import DealCard from "@/components/DealCard";
import Footer from "@/components/Footer";
import { Wifi, Smartphone, Tv, Building2, Zap, Shield, Clock, Headphones, WifiIcon, TrendingUp } from "lucide-react";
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

      <section className="py-24 bg-background">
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
              ctaHref="/internet"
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
              ctaHref="/forfaits"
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
              ctaHref="/mobile"
            />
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
              ctaHref="/promotions"
              imageSrc={routerImage}
            />
            <DealCard
              badge="Économisez Gros"
              title="Payez 6 Mois, Obtenez 1 Mois Gratuit"
              description="Économisez l'équivalent d'un mois complet en payant 6 mois d'avance. Valable sur tous nos plans internet et mobile."
              ctaLabel="En savoir plus"
              ctaHref="/promotions"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
