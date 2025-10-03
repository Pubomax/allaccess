import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import BundleCard from "@/components/BundleCard";
import DealCard from "@/components/DealCard";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layers, Gift, Sliders } from "lucide-react";
import { Link } from "wouter";

export default function Bundle() {
  const fiberTvBundles = [
    {
      name: "Home Pro Go",
      speed: "150Mbps",
      channels: "+ 94 chaînes",
      description: "Commencez avec notre forfait d'entrée de gamme. Profitez de la meilleure télévision et Internet des Caraïbes.",
      price: "77",
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20bundle%20Home%20Pro%20Go%20(150Mbps%2B94ch)%20%C3%A0%2077%24%20d'Access%20Haiti.",
      features: [
        "Données illimitées",
        "Installation gratuite avec paiement de 3 mois d'avance.",
        "Payez 6 mois et recevez 1 mois gratuit, payez 12 mois et recevez 2 mois gratuits.",
        "Économisez jusqu'à 10% avec votre carte de crédit enregistrée.",
        "Jusqu'à 50Mbps en téléversement sans limite de données.",
        "Garantie de prix de 2 ans."
      ],
      bestUsage: [
        "Streaming vidéo 4K fluide",
        "Jeux en ligne rapides",
        "Téléchargements et téléversements de fichiers volumineux",
        "Connectivité multi-appareils : Connectez et utilisez facilement plusieurs appareils simultanément"
      ],
      bundleSavings: [
        "Économisez $10/mois avec remise forfait",
        "Telehaiti Everywhere gratuit",
        "50% de réduction sur le 3e service",
        "*Installation gratuite",
        "Support VIP",
        "Gestionnaire de compte dédié"
      ]
    },
    {
      name: "Home Advanced Flex",
      speed: "250Mbps",
      channels: "+ 126 chaînes",
      description: "Meilleure combinaison de vitesse Internet et de chaînes pour utilisateurs avancés. Connectez vos appareils intelligents sans vous soucier de la qualité d'image.",
      price: "132",
      badge: "Populaire",
      highlighted: true,
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20bundle%20Home%20Advanced%20Flex%20(250Mbps%2B126ch)%20%C3%A0%20132%24%20d'Access%20Haiti.",
      features: [
        "Données illimitées",
        "Installation gratuite avec paiement de 3 mois d'avance.",
        "Payez 6 mois et recevez 1 mois gratuit, payez 12 mois et recevez 2 mois gratuits.",
        "Économisez jusqu'à 10% avec votre carte de crédit enregistrée.",
        "Jusqu'à 75Mbps en téléversement sans limite de données.",
        "Garantie de prix de 2 ans."
      ],
      bestUsage: [
        "Visioconférence et télétravail",
        "Visioconférence fluide",
        "Transferts rapides de fichiers volumineux",
        "Domotique et appareils IoT fiables : Connectez et gérez vos appareils domestiques intelligents, systèmes de sécurité et gadgets IoT."
      ],
      bundleSavings: [
        "Économisez $35/mois avec remise forfait",
        "Telehaiti Everywhere gratuit",
        "50% de réduction sur le 3e service",
        "*Installation gratuite",
        "Support VIP",
        "Gestionnaire de compte dédié"
      ]
    },
    {
      name: "Fiber Biz Premier",
      speed: "400Mbps",
      channels: "+ 138 chaînes",
      description: "Profitez de l'illimité : vitesse fibre fulgurante jusqu'à 100Mbps, toutes les chaînes locales et internationales plus stations radio gratuites.",
      price: "220",
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20bundle%20Fiber%20Biz%20Premier%20(400Mbps%2B138ch)%20%C3%A0%20220%24%20d'Access%20Haiti.",
      features: [
        "Données illimitées",
        "Installation gratuite avec paiement de 3 mois d'avance.",
        "Payez 6 mois et recevez 1 mois gratuit, payez 12 mois et recevez 2 mois gratuits.",
        "Économisez jusqu'à 10% avec votre carte de crédit enregistrée.",
        "Jusqu'à 100Mbps en téléversement sans limite de données.",
        "Garantie de prix de 2 ans."
      ],
      bestUsage: [
        "Streaming Ultra-HD 4K/8K",
        "Télétravail et visioconférence",
        "Hébergement de serveurs web",
        "Analytique de données en temps réel : Traitez et analysez de grandes quantités de données en temps réel, permettant une prise de décision plus rapide et éclairée."
      ],
      bundleSavings: [
        "Économisez $54/mois avec remise forfait",
        "Telehaiti Everywhere gratuit",
        "50% de réduction sur le 3e service",
        "*Installation gratuite",
        "Support VIP",
        "Gestionnaire de compte dédié"
      ]
    }
  ];

  const lteTvBundles = [
    {
      name: "BasicGo",
      price: "63.99",
      channels: "94 Chaînes",
      speed: "12 Mbps Téléchargement",
      savings: "Excellent rapport qualité-prix",
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20bundle%20LTE%20TV%20BasicGo%20(94ch%2B12Mbps)%20%C3%A0%2063.99%24%20d'Access%20Haiti."
    },
    {
      name: "RegularFlex",
      price: "99.99",
      channels: "126 Chaînes",
      speed: "15 Mbps Téléchargement",
      savings: "Économisez jusqu'à $30",
      badge: "Populaire",
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20bundle%20LTE%20TV%20RegularFlex%20(126ch%2B15Mbps)%20%C3%A0%2099.99%24%20d'Access%20Haiti."
    },
    {
      name: "PremiumPremier",
      price: "149.99",
      channels: "138 Chaînes",
      speed: "20 Mbps Téléchargement",
      savings: "Économisez jusqu'à $20",
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20bundle%20LTE%20TV%20PremiumPremier%20(138ch%2B20Mbps)%20%C3%A0%20149.99%24%20d'Access%20Haiti."
    }
  ];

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
      ctaHref: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'offre%20de%20paiement%206%20mois%20avec%205%25%20de%20r%C3%A9duction%20d'Access%20Haiti."
    },
    {
      title: "Paiement 12 Mois",
      description: "Économisez 10% en payant un an d'avance",
      savings: "10% de réduction",
      ctaLabel: "En Savoir Plus",
      ctaHref: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'offre%20de%20paiement%2012%20mois%20avec%2010%25%20de%20r%C3%A9duction%20d'Access%20Haiti."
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
      ctaHref: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'offre%2050%25%20sur%20le%203e%20service%20d'Access%20Haiti."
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
        title="Regroupez vos services et économisez jusqu'à $54/mois"
        subtitle="Combinez votre forfait Internet avec un autre service et économisez jusqu'à 70% par mois."
        primaryCta={{
          label: "Commencer à économiser",
          href: "#bundles"
        }}
        secondaryCta={{
          label: "Parler à un agent",
          href: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20bundles%20Internet%2BTV%20d'Access%20Haiti."
        }}
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Regrouper, c'est économiser et bien plus encore.
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Économisez davantage, profitez de flexibilité et bénéficiez de fonctionnalités exclusives—le tout sur une seule facture. C'est le pouvoir du regroupement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Layers className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-4">Gestion Simplifiée</h3>
                <p className="text-muted-foreground">
                  Simplifiez votre vie avec un seul fournisseur pour plusieurs services.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center mx-auto mb-6">
                  <Gift className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-bold text-xl mb-4">Fonctionnalités et Bonus Améliorés</h3>
                <p className="text-muted-foreground">
                  Débloquez des avantages exclusifs disponibles uniquement avec nos services groupés.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-chart-3/10 flex items-center justify-center mx-auto mb-6">
                  <Sliders className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="font-bold text-xl mb-4">Flexibilité et Personnalisation</h3>
                <p className="text-muted-foreground">
                  Adaptez votre forfait à vos besoins uniques. Choisissez parmi une variété de vitesses Internet et de forfaits TV.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="bundles" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Fiber TV
            </h2>
            <p className="text-xl text-muted-foreground">
              Combinez Internet fibre haute vitesse avec télévision premium
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fiberTvBundles.map((bundle, idx) => (
              <BundleCard
                key={idx}
                {...bundle}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              LTE TV
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Plus de services, moins cher.
            </p>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Regroupez nos services LTE et TV fournis par Telehaiti pour économiser sur votre facture mensuelle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {lteTvBundles.map((bundle, idx) => (
              <Card key={idx} className={`hover-elevate relative ${bundle.badge ? 'border-primary border-2' : ''}`} data-testid={`card-lte-bundle-${bundle.name.toLowerCase()}`}>
                {bundle.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 bg-primary text-white text-sm font-bold rounded-full">
                      {bundle.badge}
                    </span>
                  </div>
                )}
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-6" data-testid={`text-lte-bundle-name-${bundle.name.toLowerCase()}`}>
                    {bundle.name}
                  </h3>
                  <div className="mb-6">
                    <div className="text-5xl font-black text-primary mb-2" data-testid={`text-lte-bundle-price-${bundle.name.toLowerCase()}`}>
                      ${bundle.price}
                    </div>
                    <p className="text-sm text-muted-foreground">Par mois avec</p>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-lg font-semibold text-foreground">{bundle.channels}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-lg font-semibold text-foreground">{bundle.speed}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Plus taxes et équipement.</p>
                  </div>
                  {bundle.savings && (
                    <div className="mb-6">
                      <span className="px-3 py-1 bg-chart-4/10 text-chart-4 rounded-full text-sm font-bold">
                        {bundle.savings}
                      </span>
                    </div>
                  )}
                  <Button variant="outline" className="w-full" asChild data-testid={`button-see-lte-plan-${bundle.name.toLowerCase()}`}>
                    <a href={bundle.whatsappUrl} target="_blank" rel="noopener noreferrer">Voir Détails du Plan</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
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
        <div className="max-w-5xl mx-auto px-6">
          <Card className="bg-gradient-to-r from-primary to-primary/80 border-0 text-white">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-4">
                Prêt à commencer à économiser ?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Parlez à un agent pour trouver le forfait parfait pour vos besoins
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-primary" asChild data-testid="button-contact-bundle">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20parler%20%C3%A0%20un%20agent%20concernant%20les%20bundles%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Nous Contacter</a>
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-white text-white" asChild data-testid="button-call-bundle">
                  <a href="tel:+50928126000">Appeler : 2812-6000</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>*Les termes et conditions s'appliquent. Les offres sont sujettes à changement sans préavis.</p>
            <p>Installation gratuite disponible avec paiement de 3 mois d'avance.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
