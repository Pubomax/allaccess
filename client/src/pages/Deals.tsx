import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import DealCard from "@/components/DealCard";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Percent, Gift, Clock, Star } from "lucide-react";
import heroImage from '@assets/generated_images/Haitian_family_using_devices_fd6f8be7.png';
import { Link } from "wouter";

export default function Deals() {
  const featuredDeal = {
    title: "Forfait All-Access",
    description: "Internet Fibre + Mobile 4G LTE + TV Télehaiti",
    price: "69",
    originalPrice: "134",
    savings: "50% d'économie",
    badge: "Meilleure Offre",
    features: [
      "Internet Fibre jusqu'à 300 Mbps",
      "Mobile 4G LTE illimité",
      "175+ chaînes TV HD",
      "WiFi gratuit inclus",
      "Installation gratuite*"
    ]
  };

  const deals = [
    {
      title: "Installation Gratuite",
      description: "Payez 3 mois d'avance et profitez de l'installation gratuite",
      badge: "Populaire",
      savings: "$75 d'économie",
      ctaLabel: "Profiter",
      ctaHref: "/internet"
    },
    {
      title: "Paiement 6 Mois",
      description: "Recevez 5% de réduction en payant 6 mois d'avance",
      savings: "5% de réduction",
      ctaLabel: "En Savoir Plus",
      ctaHref: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20la%20promotion%20paiement%206%20mois%20(5%25%20de%20r%C3%A9duction)%20d'Access%20Haiti."
    },
    {
      title: "Paiement 12 Mois",
      description: "Économisez 10% en payant un an d'avance",
      savings: "10% de réduction",
      ctaLabel: "En Savoir Plus",
      ctaHref: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20la%20promotion%20paiement%2012%20mois%20(10%25%20de%20r%C3%A9duction)%20d'Access%20Haiti."
    },
    {
      title: "Bundle Internet + TV",
      description: "TV Télehaiti GRATUITE avec tout forfait Internet Fibre",
      badge: "Toujours Disponible",
      savings: "TV gratuite ($15)",
      ctaLabel: "Voir Plans",
      ctaHref: "/internet"
    },
    {
      title: "50% sur 3e Service",
      description: "Ajoutez un troisième service et économisez 50%",
      savings: "Jusqu'à 50%",
      ctaLabel: "Calculer",
      ctaHref: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20la%20promotion%2050%25%20sur%20le%203e%20service%20d'Access%20Haiti."
    },
    {
      title: "Forfait Mobile + Hotspot",
      description: "Mobile 4G LTE avec hotspot WiFi pour seulement $39.99/mois",
      savings: "8 appareils",
      ctaLabel: "Commander",
      ctaHref: "/mobile"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        badge="Offres Spéciales"
        title="Promotions & Forfaits"
        subtitle="Économisez sur nos services Internet, Mobile et TV. Offres limitées et forfaits avantageux disponibles maintenant."
        primaryCta={{
          label: "Voir Toutes les Offres",
          href: "#deals"
        }}
        secondaryCta={{
          label: "Contactez-nous",
          href: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20promotions%20d'Access%20Haiti."
        }}
        imageSrc={heroImage}
        imageAlt="Promotions Access Haiti"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold mb-4">
              <Star className="w-4 h-4" />
              OFFRE VEDETTE
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {featuredDeal.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {featuredDeal.description}
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="border-2 border-primary hover-elevate">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="inline-block px-4 py-1 bg-primary text-white rounded-full text-sm font-bold mb-4">
                    {featuredDeal.badge}
                  </div>
                  <div className="flex items-center justify-center gap-4 mb-2">
                    <span className="text-5xl font-black text-foreground">
                      ${featuredDeal.price}
                      <span className="text-xl text-muted-foreground">/mois</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xl text-muted-foreground line-through">
                      ${featuredDeal.originalPrice}/mois
                    </span>
                    <span className="px-3 py-1 bg-chart-4/10 text-chart-4 rounded-full text-sm font-bold">
                      {featuredDeal.savings}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {featuredDeal.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full" size="lg" asChild data-testid="button-get-all-access">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20Forfait%20All-Access%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Commander Maintenant</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="deals" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Toutes Nos Promotions
            </h2>
            <p className="text-xl text-muted-foreground">
              Profitez de nos offres spéciales et économisez
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deals.map((deal, idx) => (
              <DealCard
                key={idx}
                title={deal.title}
                description={deal.description}
                badge={deal.badge}
                savings={deal.savings}
                ctaLabel={deal.ctaLabel}
                ctaHref={deal.ctaHref}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Comment Profiter de Nos Offres
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Trois façons simples d'économiser
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Percent className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-4">Paiement Anticipé</h3>
                <p className="text-muted-foreground">
                  Payez 3, 6 ou 12 mois d'avance et bénéficiez de réductions allant jusqu'à 10% et d'une installation gratuite
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center mx-auto mb-6">
                  <Gift className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-bold text-xl mb-4">Forfaits Groupés</h3>
                <p className="text-muted-foreground">
                  Combinez Internet, Mobile et TV pour économiser jusqu'à 50% sur certains services
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-chart-3/10 flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="font-bold text-xl mb-4">Offres Limitées</h3>
                <p className="text-muted-foreground">
                  Profitez de nos promotions spéciales et offres saisonnières pour des économies exceptionnelles
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <Card className="bg-gradient-to-r from-primary to-primary/80 border-0 text-white">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">
                Prêt à Économiser?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Contactez-nous pour trouver l'offre parfaite pour vous
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-primary" asChild data-testid="button-contact-deals">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20promotions%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Contactez-nous</a>
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-white text-white" asChild data-testid="button-call-deals">
                  <a href="tel:+50928126000">Appelez: 2812-6000</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>*Les conditions générales s'appliquent. Les offres peuvent être modifiées sans préavis.</p>
            <p>Installation gratuite disponible avec paiement de 3 mois d'avance.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
