import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wifi, Camera, Home, Shield, Zap, Smartphone, Lock, WifiOff, Router, Monitor } from "lucide-react";
import { Link } from "wouter";

export default function Business() {
  const solutions = [
    {
      title: "Mesh WiFi System",
      description: "Couverture WiFi complète dans toute votre maison sans zones mortes",
      icon: Wifi,
      features: [
        "Couverture jusqu'à 500m²",
        "100+ appareils simultanés",
        "WiFi 6 ultra-rapide",
        "Configuration automatique",
        "Gestion via application mobile"
      ],
      price: "$150",
      priceDetail: "installation unique",
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20Mesh%20WiFi%20System%20d'Access%20Haiti."
    },
    {
      title: "Caméras de Sécurité",
      description: "Surveillez votre maison 24/7 avec nos caméras intelligentes",
      icon: Camera,
      features: [
        "Caméras HD 1080p/4K",
        "Vision nocturne infrarouge",
        "Détection de mouvement",
        "Stockage cloud sécurisé",
        "Accès mobile à distance"
      ],
      price: "À partir de $99",
      priceDetail: "par caméra",
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20Cam%C3%A9ras%20de%20S%C3%A9curit%C3%A9%20d'Access%20Haiti."
    },
    {
      title: "Maison Connectée",
      description: "Contrôlez votre maison intelligente depuis votre smartphone",
      icon: Home,
      features: [
        "Éclairage intelligent",
        "Thermostats connectés",
        "Serrures intelligentes",
        "Prises connectées",
        "Contrôle vocal (Alexa, Google)"
      ],
      price: "Solution personnalisée",
      priceDetail: "selon vos besoins",
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20la%20Maison%20Connect%C3%A9e%20d'Access%20Haiti."
    },
    {
      title: "Backup Internet",
      description: "Internet de secours automatique pour ne jamais être déconnecté",
      icon: WifiOff,
      features: [
        "Basculement automatique",
        "Double connexion (Fiber + 4G)",
        "Connexion ininterrompue",
        "Monitoring en temps réel",
        "Rapport de disponibilité"
      ],
      price: "À partir de $50/mois",
      priceDetail: "connexion de backup",
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20Backup%20Internet%20d'Access%20Haiti."
    },
    {
      title: "Contrôle Parental",
      description: "Protégez vos enfants en ligne avec nos outils avancés",
      icon: Shield,
      features: [
        "Filtrage de contenu",
        "Limite de temps d'écran",
        "Blocage d'applications",
        "Rapports d'activité",
        "Géolocalisation sécurisée"
      ],
      price: "Inclus",
      priceDetail: "avec Mesh WiFi",
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20Contr%C3%B4le%20Parental%20d'Access%20Haiti."
    },
    {
      title: "Réseau Invité",
      description: "Réseau WiFi séparé pour vos visiteurs et appareils IoT",
      icon: Router,
      features: [
        "Réseau isolé et sécurisé",
        "Accès temporaire pour invités",
        "Bande passante limitée",
        "Protection de votre réseau principal",
        "Configuration facile"
      ],
      price: "Inclus",
      priceDetail: "configuration standard",
      whatsappMessage: "Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20R%C3%A9seau%20Invit%C3%A9%20d'Access%20Haiti."
    }
  ];

  const benefits = [
    { 
      icon: Zap, 
      title: "Installation Rapide", 
      description: "Nos techniciens installent tout en quelques heures"
    },
    { 
      icon: Smartphone, 
      title: "Contrôle Mobile", 
      description: "Gérez tout depuis votre smartphone"
    },
    { 
      icon: Shield, 
      title: "Sécurité Garantie", 
      description: "Protection avancée contre les menaces"
    },
    { 
      icon: Monitor, 
      title: "Support 24/7", 
      description: "Assistance technique disponible jour et nuit"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        badge="Solutions Maison"
        title="Transformez votre maison en maison intelligente"
        subtitle="Solutions complètes pour la maison connectée: Mesh WiFi, caméras de sécurité, contrôle intelligent et backup internet. Vivez dans le confort et la sécurité."
        primaryCta={{
          label: "Demander un Devis",
          href: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20vos%20solutions%20pour%20la%20maison%20d'Access%20Haiti."
        }}
        secondaryCta={{
          label: "Voir les Solutions",
          href: "#solutions"
        }}
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Pourquoi Choisir Nos Solutions?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Des technologies modernes pour votre confort et votre sécurité
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <Card key={idx} className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Nos Solutions pour la Maison
            </h2>
            <p className="text-xl text-muted-foreground">
              Tout ce dont vous avez besoin pour une maison moderne et sécurisée
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, idx) => (
              <Card key={idx} className="hover-elevate">
                <CardHeader>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <solution.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{solution.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{solution.description}</p>
                    </div>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-3">
                    <p className="text-2xl font-bold text-primary">{solution.price}</p>
                    <p className="text-xs text-muted-foreground">{solution.priceDetail}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {solution.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <a href={`https://wa.me/50939126000?text=${solution.whatsappMessage}`} target="_blank" rel="noopener noreferrer">
                      <Button className="w-full" variant="outline" data-testid={`button-solution-${idx}`}>
                        En savoir plus
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Offres Spéciales Combinées
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Économisez en combinant plusieurs solutions pour votre maison
              </p>
              <div className="space-y-6">
                <Card className="hover-elevate bg-primary/5 border-primary/20">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-xl mb-2">Pack Sécurité Complète</h3>
                    <p className="text-muted-foreground mb-4">
                      Mesh WiFi + 4 Caméras de sécurité + Installation
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-primary">$599</span>
                      <span className="text-sm text-muted-foreground line-through">$750</span>
                      <span className="text-sm font-semibold text-green-600">Économisez $151</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-elevate bg-chart-2/5 border-chart-2/20">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-xl mb-2">Pack Maison Intelligente</h3>
                    <p className="text-muted-foreground mb-4">
                      Mesh WiFi + Contrôles intelligents + Backup Internet
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-chart-2">$299</span>
                      <span className="text-sm text-muted-foreground">+ $50/mois</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-elevate bg-chart-3/5 border-chart-3/20">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-xl mb-2">Pack Ultra Connecté</h3>
                    <p className="text-muted-foreground mb-4">
                      Toutes les solutions + Support Premium
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-chart-3">$899</span>
                      <span className="text-sm text-muted-foreground line-through">$1200</span>
                      <span className="text-sm font-semibold text-green-600">Économisez $301</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="bg-background p-8 rounded-lg border border-border">
              <h3 className="text-2xl font-bold mb-6">Comment ça marche?</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Consultation Gratuite</h4>
                    <p className="text-muted-foreground">Nous évaluons vos besoins et votre maison</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Devis Personnalisé</h4>
                    <p className="text-muted-foreground">Proposition adaptée à votre budget</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Installation Professionnelle</h4>
                    <p className="text-muted-foreground">Installation rapide par nos experts</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Formation & Support</h4>
                    <p className="text-muted-foreground">Nous vous formons et restons disponibles 24/7</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20vos%20offres%20sp%C3%A9ciales%20combin%C3%A9es%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">
                  <Button className="w-full" size="lg" data-testid="button-request-quote">
                    Demander un Devis Gratuit
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-background">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Prêt à Transformer Votre Maison?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Contactez-nous pour une consultation gratuite et découvrez comment rendre votre maison plus intelligente et sécurisée
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20une%20consultation%20gratuite%20pour%20transformer%20ma%20maison%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">
              <Button size="lg" data-testid="button-contact-home-solutions">
                <Home className="w-4 h-4 mr-2" />
                Consultation Gratuite
              </Button>
            </a>
            <Link href="tel:+50928126000">
              <Button size="lg" variant="outline" data-testid="button-call-home-solutions">
                Appelez: 2812-6000
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
