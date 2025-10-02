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
      channels: "+ 94 channels",
      description: "Get started with our entry level bundle plan. Experience the best television plus internet in the Caribbean.",
      price: "70",
      features: [
        "Unlimited Data",
        "Get free installation with 3 months in advance.",
        "Pay 6 months and get 1 month free, pay 12 months and get 2 months free.",
        "Save up to 10% with your credit card on file.",
        "Get up to 25Mbps upload with no data caps.",
        "2 year price guarantee."
      ],
      bestUsage: [
        "Ultra-HD 4K/8K streaming",
        "Remote work and video conferencing",
        "Hosting web servers",
        "Real-time data analytics: Process and analyze vast amounts of data in real-time, enabling quicker and more informed decision-making."
      ],
      bundleSavings: [
        "Save $10/mo on bundle discount",
        "Free Telehaiti Everywhere",
        "50% OFF on third service",
        "*Free install",
        "VIP support",
        "Dedicated Account Manager"
      ]
    },
    {
      name: "Home Advance Flex",
      speed: "250Mbps",
      channels: "+ 126 channels",
      description: "Best Internet speed and channel combination for more advance users. Connect your smart devices without worrying about image quality.",
      price: "120",
      badge: "Popular",
      highlighted: true,
      features: [
        "Unlimited Data",
        "Get free installation with 3 months in advance.",
        "Pay 6 months and get 1 month free, pay 12 months and get 2 months free.",
        "Save up to 10% with your credit card on file.",
        "Get up to 30Mbps upload with no data caps.",
        "2 year price guarantee."
      ],
      bestUsage: [
        "Video conferencing and remote work",
        "Seamless video conferencing",
        "Rapid large file transfers",
        "Reliable home automation and IoT devices: Connect and manage your smart home devices, security systems, and IoT gadgets."
      ],
      bundleSavings: [
        "Save $35/mo on bundle discount",
        "Free Telehaiti Everywhere",
        "50% OFF on third service",
        "*Free install",
        "VIP support",
        "Dedicated Account Manager"
      ]
    },
    {
      name: "Home Biz Premier",
      speed: "400Mbps",
      channels: "+ 138 channels",
      description: "Enjoy the Unlimited everything: blazing fiber speed up to 30Mbps, all local and international channels plus free radio stations.",
      price: "200",
      features: [
        "Unlimited Data",
        "Get free installation with 3 months in advance.",
        "Pay 6 months and get 1 month free, pay 12 months and get 2 months free.",
        "Save up to 10% with your credit card on file.",
        "Get up to 75Mbps upload with no data caps.",
        "2 year price guarantee."
      ],
      bestUsage: [
        "Smooth 4K video streaming",
        "Fast online gaming",
        "Large file downloads and uploads",
        "Multiple device connectivity: Effortlessly connect and use multiple devices simultaneously"
      ],
      bundleSavings: [
        "Save $54/mo on bundle discount",
        "Free Telehaiti Everywhere",
        "50% OFF on third service",
        "*Free install",
        "VIP support",
        "Dedicated Account Manager"
      ]
    }
  ];

  const lteTvBundles = [
    {
      name: "BasicGo",
      price: "63.99",
      channels: "94 Channels",
      speed: "12 Mbps Download",
      savings: "Great Value"
    },
    {
      name: "RegularFlex",
      price: "99.99",
      channels: "126 Channels",
      speed: "15 Mbps Download",
      savings: "Save up to $30",
      badge: "Popular"
    },
    {
      name: "PremiumPremier",
      price: "149.99",
      channels: "138 Channels",
      speed: "20 Mbps Download",
      savings: "Save up to $20"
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
      ctaHref: "/contact"
    },
    {
      title: "Paiement 12 Mois",
      description: "Économisez 10% en payant un an d'avance",
      savings: "10% de réduction",
      ctaLabel: "En Savoir Plus",
      ctaHref: "/contact"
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
      ctaHref: "/contact"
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
        title="Bundle your services and save up to $54/Mo."
        subtitle="Bundle your internet plan with another service and save up to 70% a month."
        primaryCta={{
          label: "Start Saving",
          href: "#bundles"
        }}
        secondaryCta={{
          label: "Talk to an Agent",
          href: "/contact"
        }}
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Bundle is saving and so much more.
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Save more, enjoy flexibility, and get exclusive features—all in one bill. That's the power of bundling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Layers className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-4">Hassle-Free Management</h3>
                <p className="text-muted-foreground">
                  Simplify your life with one provider for multiple services.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center mx-auto mb-6">
                  <Gift className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-bold text-xl mb-4">Enhanced Features and Bonuses</h3>
                <p className="text-muted-foreground">
                  Unlock exclusive perks only available with our bundled services.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-chart-3/10 flex items-center justify-center mx-auto mb-6">
                  <Sliders className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="font-bold text-xl mb-4">Flexibility and Customization</h3>
                <p className="text-muted-foreground">
                  Tailor your bundle to fit your unique needs. Choose from a variety of Internet speeds and TV packages.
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
              Combine high-speed fiber internet with premium television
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
              Get more, pay less.
            </p>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Bundle our LTE and TV service provided by Telehaiti to save on your monthly bill.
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
                    <p className="text-sm text-muted-foreground">Per month with</p>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-lg font-semibold text-foreground">{bundle.channels}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-lg font-semibold text-foreground">{bundle.speed}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Plus taxes and equipment.</p>
                  </div>
                  {bundle.savings && (
                    <div className="mb-6">
                      <span className="px-3 py-1 bg-chart-4/10 text-chart-4 rounded-full text-sm font-bold">
                        {bundle.savings}
                      </span>
                    </div>
                  )}
                  <Button variant="outline" className="w-full" asChild data-testid={`button-see-lte-plan-${bundle.name.toLowerCase()}`}>
                    <Link href="/contact">See Plan Details</Link>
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
                Ready to Start Saving?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Talk to an agent to find the perfect bundle for your needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-primary" asChild data-testid="button-contact-bundle">
                  <Link href="/contact">Contact Us</Link>
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-white text-white" asChild data-testid="button-call-bundle">
                  <a href="tel:+50928126000">Call: 2812-6000</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>*Terms and conditions apply. Offers subject to change without notice.</p>
            <p>Free installation available with 3 months advance payment.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
