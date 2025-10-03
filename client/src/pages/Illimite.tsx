import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Wifi, Tv, Smartphone, Shield, TrendingUp, Zap, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Link } from "wouter";

export default function Illimite() {
  const bundles = [
    {
      id: "entry",
      name: "Forfait Essentiel",
      price: "$69",
      period: "/mois",
      channels: "94 chaînes",
      speed: "Jusqu'à 100 Mbps",
      features: [
        "Internet fibre illimité",
        "TéléHaiti Go inclus",
        "Hotspot 4G LTE",
        "Installation gratuite",
        "Support VIP",
        "WiFi avancé"
      ],
      popular: false,
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20Forfait%20Essentiel%20(100%20Mbps%20%2B%20T%C3%A9l%C3%A9Haiti%20Go%20%2B%20Hotspot)%20d'Access%20Haiti."
    },
    {
      id: "premium",
      name: "Forfait Premium",
      price: "$119",
      period: "/mois",
      channels: "126 chaînes",
      speed: "Jusqu'à 500 Mbps",
      features: [
        "Internet fibre illimité",
        "TéléHaiti Flex inclus",
        "Hotspot 4G LTE premium",
        "Connexion business (backup)",
        "Installation experte",
        "Support prioritaire 24/7",
        "Routeur WiFi 6"
      ],
      popular: true,
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20Forfait%20Premium%20(500%20Mbps%20%2B%20T%C3%A9l%C3%A9Haiti%20Flex%20%2B%20Hotspot)%20d'Access%20Haiti."
    },
    {
      id: "ultimate",
      name: "Forfait Ultime",
      price: "$179",
      period: "/mois",
      channels: "174 chaînes premium",
      speed: "Jusqu'à 1 Gbps",
      features: [
        "Internet fibre illimité 1 Gbps",
        "TéléHaiti Best inclus",
        "Hotspot 4G LTE illimité",
        "3ème connexion gratuite (20 Mbps)",
        "IP fixe incluse",
        "Installation VIP",
        "Support dédié 24/7",
        "Routeur WiFi 6 Ultra",
        "FiberGuard protection"
      ],
      popular: false,
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20Forfait%20Ultime%20(1%20Gbps%20%2B%20T%C3%A9l%C3%A9Haiti%20Best%20%2B%20FiberGuard)%20d'Access%20Haiti."
    }
  ];

  const benefits = [
    {
      icon: Wifi,
      title: "100% Illimité",
      description: "Aucune limite de données. Naviguez, streamez et téléchargez sans restriction."
    },
    {
      icon: Tv,
      title: "TéléHaiti Inclus",
      description: "Accédez à 94-174 chaînes selon votre forfait. Streaming partout avec l'app TéléHaiti."
    },
    {
      icon: Smartphone,
      title: "Hotspot 4G LTE",
      description: "Connexion mobile illimitée incluse. Jusqu'à 8 appareils simultanés."
    },
    {
      icon: Shield,
      title: "FiberGuard Protection",
      description: "Service de backup automatique. Connexion garantie même en cas de panne."
    },
    {
      icon: TrendingUp,
      title: "Vitesses Supérieures",
      description: "De 100 Mbps à 1 Gbps. Performance optimale pour tous vos besoins."
    },
    {
      icon: Zap,
      title: "Installation Gratuite",
      description: "Configuration professionnelle offerte avec paiement à l'avance de 3 mois."
    },
    {
      icon: Users,
      title: "Support VIP",
      description: "Assistance prioritaire 24/7. Experts dédiés à votre service."
    },
    {
      icon: Check,
      title: "Sans Engagement",
      description: "Résiliez quand vous voulez. Promotions : 6 mois = 1 mois gratuit, 12 mois = 2 mois gratuits."
    }
  ];

  const fiberPlans = [
    {
      name: "Fiber Starter",
      speed: "100 Mbps",
      upload: "15 Mbps",
      tv: "TéléHaiti Go",
      price: "$50",
      features: ["Streaming 4K", "Appareils multiples", "Illimité"],
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Fiber%20Starter%20(100%20Mbps)%20d'Access%20Haiti."
    },
    {
      name: "Standard Fiber",
      speed: "200 Mbps",
      upload: "20 Mbps",
      tv: "TéléHaiti Flex",
      price: "$75",
      features: ["Vidéoconférence", "Télétravail", "Maison connectée"],
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Standard%20Fiber%20(200%20Mbps)%20d'Access%20Haiti."
    },
    {
      name: "Advanced Fiber",
      speed: "500 Mbps",
      upload: "50 Mbps",
      tv: "TéléHaiti Flex",
      price: "$100",
      features: ["Gaming rapide", "Transferts fichiers", "Streaming multiple"],
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Advanced%20Fiber%20(500%20Mbps)%20d'Access%20Haiti."
    },
    {
      name: "Ultra Fiber",
      speed: "1 Gbps",
      upload: "100 Mbps",
      tv: "TéléHaiti Best",
      price: "$150",
      features: ["8K streaming", "Serveurs web", "Analytique temps réel"],
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Ultra%20Fiber%20(1%20Gbps)%20d'Access%20Haiti."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        title="Un Monde d'Illimité"
        subtitle="Internet fibre sans limite, TV premium, et hotspot mobile - tout en un forfait"
        primaryCta={{
          label: "Voir les forfaits",
          href: "#forfaits"
        }}
        secondaryCta={{
          label: "Nous Contacter",
          href: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20forfaits%20illimit%C3%A9s%20d'Access%20Haiti."
        }}
      />

      {/* Benefits Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Pourquoi Choisir Illimité?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des forfaits complets qui combinent internet ultra-rapide, télévision premium et mobilité sans compromis.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <Card key={`benefit-${idx}`} className="hover-elevate" data-testid={`card-benefit-${idx}`}>
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bundles Section */}
      <section id="forfaits" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Forfaits Tout-en-Un</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choisissez le forfait qui correspond à vos besoins. Tous incluent internet illimité, TV et hotspot mobile.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {bundles.map((bundle) => (
              <Card 
                key={bundle.id} 
                className={`relative hover-elevate ${bundle.popular ? 'border-primary shadow-lg' : ''}`}
                data-testid={`card-bundle-${bundle.id}`}
              >
                {bundle.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                      Plus Populaire
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl mb-2">{bundle.name}</CardTitle>
                  <div className="mb-2">
                    <span className="text-4xl font-bold">{bundle.price}</span>
                    <span className="text-muted-foreground">{bundle.period}</span>
                  </div>
                  <CardDescription className="text-base">
                    {bundle.speed} • {bundle.channels}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {bundle.features.map((feature, idx) => (
                      <li key={`${bundle.id}-feature-${idx}`} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full" 
                    variant={bundle.popular ? "default" : "outline"}
                    asChild
                    data-testid={`button-select-${bundle.id}`}
                  >
                    <a href={`https://wa.me/50939126000?text=${bundle.whatsappMessage}`} target="_blank" rel="noopener noreferrer">Souscrire Maintenant</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              * Installation gratuite avec paiement à l'avance de 3 mois. Taxes TCA non incluses.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              <strong>Promotions:</strong> Payez 6 mois, obtenez 1 mois gratuit | Payez 12 mois, obtenez 2 mois gratuits
            </p>
          </div>
        </div>
      </section>

      {/* Individual Fiber Plans */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Plans Fibre Individuels</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Besoin uniquement d'internet? Choisissez parmi nos plans fibre haute vitesse.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {fiberPlans.map((plan, idx) => (
              <Card key={`fiber-plan-${idx}`} className="hover-elevate" data-testid={`card-fiber-${idx}`}>
                <CardHeader>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>
                    <div className="text-3xl font-bold text-foreground mt-2">{plan.speed}</div>
                    <div className="text-sm mt-1">Upload: {plan.upload}</div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Prix</span>
                      <span className="text-2xl font-bold">{plan.price}<span className="text-sm text-muted-foreground">/mois</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Tv className="w-4 h-4 text-primary" />
                      <span>{plan.tv}</span>
                    </div>
                    <div className="pt-3 border-t">
                      <ul className="space-y-2">
                        {plan.features.map((feature, fIdx) => (
                          <li key={`${plan.name}-feature-${fIdx}`} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-primary" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full" asChild data-testid={`button-fiber-${idx}`}>
                    <a href={`https://wa.me/50939126000?text=${plan.whatsappMessage}`} target="_blank" rel="noopener noreferrer">Commander</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FiberGuard Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="bg-primary text-primary-foreground p-8 flex flex-col justify-center">
                  <Shield className="w-12 h-12 mb-4" />
                  <h3 className="text-2xl font-bold mb-4">FiberGuard Protection</h3>
                  <p className="text-primary-foreground/90 mb-6">
                    Protégez votre connexion avec notre service de backup automatique. En cas de panne fibre, 
                    basculez instantanément sur le réseau 4G LTE.
                  </p>
                  <div className="text-3xl font-bold mb-2">À partir de $10<span className="text-lg font-normal">/mois</span></div>
                </div>
                <div className="p-8 bg-card">
                  <h4 className="font-semibold mb-4">Caractéristiques:</h4>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">Basculement automatique vers 4G LTE</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">Connexion garantie 24/7</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">Hotspot jusqu'à 8 appareils</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">3 mois d'essai gratuit</span>
                    </li>
                  </ul>
                  <Button className="w-full" asChild data-testid="button-fiberguard">
                    <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20service%20FiberGuard%20Protection%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">En Savoir Plus</a>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Services Additionnels</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Personnalisez votre expérience avec nos services professionnels.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="hover-elevate" data-testid="card-service-ip">
              <CardHeader>
                <CardTitle>Adresses IP Fixes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Idéal pour héberger des serveurs, caméras de sécurité et applications professionnelles.
                </p>
                <p className="text-2xl font-bold">$15<span className="text-sm text-muted-foreground">/mois</span></p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-service-camera">
              <CardHeader>
                <CardTitle>Systèmes de Caméras</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Installation et configuration complètes de systèmes de surveillance connectés.
                </p>
                <p className="text-2xl font-bold">Sur devis</p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-service-it">
              <CardHeader>
                <CardTitle>Gestion IT</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Support technique dédié, gestion de réseau et solutions personnalisées.
                </p>
                <p className="text-2xl font-bold">Sur mesure</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Prêt à Passer à l'Illimité?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contactez-nous dès aujourd'hui pour profiter de nos forfaits illimités avec installation gratuite.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild data-testid="button-cta-contact">
                <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20forfaits%20illimit%C3%A9s%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Nous Contacter</a>
              </Button>
              <Button size="lg" variant="outline" asChild data-testid="button-cta-coverage">
                <Link href="/couverture">Vérifier la Couverture</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
