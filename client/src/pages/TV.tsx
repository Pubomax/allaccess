import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PricingCard from "@/components/PricingCard";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Tv, Smartphone, Globe, Play, MonitorPlay, Radio } from "lucide-react";
import tvImage from '@assets/generated_images/Living_room_with_TV_f2ec6dfb.png';
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function TV() {
  const channelCategories = [
    { name: "Chaînes Locales", count: "25+", icon: Radio },
    { name: "Chaînes Internationales", count: "100+", icon: Globe },
    { name: "Sports", count: "20+", icon: Play },
    { name: "Divertissement", count: "30+", icon: MonitorPlay },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        badge="175+ Chaînes HD"
        title="TV Télehaiti"
        subtitle="Le meilleur de la télévision locale et internationale. Streaming disponible partout. À partir de $5/mois ou gratuit avec votre forfait Internet."
        primaryCta={{
          label: "Voir les Forfaits",
          href: "#plans"
        }}
        secondaryCta={{
          label: "Liste des Chaînes",
          href: "#channels"
        }}
        imageSrc={tvImage}
        imageAlt="Service TV Télehaiti Access Haiti"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Catégories de Chaînes
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Plus de 175 chaînes HD pour toute la famille
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {channelCategories.map((category, idx) => (
              <Card key={idx} className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mx-auto mb-4">
                    <category.icon className="w-6 h-6 text-chart-3" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{category.name}</h3>
                  <p className="text-2xl font-black text-primary">{category.count}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Forfaits TV Télehaiti
            </h2>
            <p className="text-xl text-muted-foreground">
              Choisissez le forfait qui vous convient
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PricingCard
              name="TV Standalone"
              price="5"
              features={[
                "175+ chaînes HD",
                "Chaînes locales haïtiennes",
                "Chaînes internationales",
                "Application streaming",
                "1 appareil simultané"
              ]}
              ctaLabel="Commander"
              ctaHref="/contact"
              data-testid="card-tv-standalone"
            />
            <PricingCard
              name="TV Premium"
              price="15"
              badge="Plus de Contenu"
              highlighted
              features={[
                "Tout du plan Standard",
                "Chaînes sports premium",
                "Chaînes cinéma",
                "3 appareils simultanés",
                "Enregistrement cloud"
              ]}
              ctaLabel="Commander"
              ctaHref="/contact"
              data-testid="card-tv-premium"
            />
            <PricingCard
              name="TV + Internet"
              price="50"
              badge="Meilleure Valeur"
              features={[
                "TV Télehaiti incluse GRATUIT",
                "Internet Fibre 100 Mbps",
                "WiFi gratuit",
                "Données illimitées",
                "Installation gratuite*"
              ]}
              ctaLabel="Commander"
              ctaHref="/internet"
              data-testid="card-tv-internet-bundle"
            />
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              *Installation gratuite avec paiement de 3 mois d'avance
            </p>
          </div>
        </div>
      </section>

      <section id="channels" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Chaînes Populaires
            </h2>
            <p className="text-xl text-muted-foreground">
              Une sélection des chaînes les plus regardées
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                  <Radio className="w-5 h-5 text-primary" />
                  Chaînes Locales Haïtiennes
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Télévision Nationale d'Haïti (TNH)</li>
                  <li>• Radio Télévision Caraïbes</li>
                  <li>• Télé Pacific</li>
                  <li>• Télé Métropole</li>
                  <li>• Vision 2000</li>
                  <li>• Télé Pluriel</li>
                  <li>• Et 20+ autres chaînes locales</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-chart-2" />
                  Chaînes Internationales
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• CNN International</li>
                  <li>• BBC World News</li>
                  <li>• TV5 Monde</li>
                  <li>• RFI</li>
                  <li>• ESPN</li>
                  <li>• Discovery Channel</li>
                  <li>• Et 100+ autres chaînes</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-get-full-channel-list">
                Obtenir la Liste Complète
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Streaming Partout
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Regardez vos chaînes préférées sur tous vos appareils. Application mobile disponible pour iOS et Android.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Tv className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Smart TV</h3>
                    <p className="text-muted-foreground">Compatible avec la plupart des téléviseurs connectés</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center flex-shrink-0">
                    <Smartphone className="w-5 h-5 text-chart-2" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Mobile & Tablette</h3>
                    <p className="text-muted-foreground">Applications iOS et Android disponibles</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center flex-shrink-0">
                    <MonitorPlay className="w-5 h-5 text-chart-3" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Ordinateur</h3>
                    <p className="text-muted-foreground">Regardez en ligne via votre navigateur</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-card p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-6">Économisez avec nos Forfaits</h3>
              <div className="space-y-4">
                <div className="p-4 bg-primary/5 rounded-lg border-l-4 border-primary">
                  <p className="font-bold text-lg">TV GRATUITE</p>
                  <p className="text-sm text-muted-foreground">Incluse avec tous les forfaits Internet Fibre</p>
                </div>
                <div className="p-4 bg-chart-2/5 rounded-lg border-l-4 border-chart-2">
                  <p className="font-bold text-lg">Forfait All-Access - $69</p>
                  <p className="text-sm text-muted-foreground">Internet + Mobile + TV pour un prix imbattable</p>
                </div>
                <div className="p-4 bg-chart-3/5 rounded-lg border-l-4 border-chart-3">
                  <p className="font-bold text-lg">50% de Réduction</p>
                  <p className="text-sm text-muted-foreground">Sur le 3e service ajouté</p>
                </div>
              </div>
              <div className="mt-6">
                <Link href="/contact">
                  <Button className="w-full" size="lg" data-testid="button-contact-tv">
                    Contactez-nous pour Commander
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
