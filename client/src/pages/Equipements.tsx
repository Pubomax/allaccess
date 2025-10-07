import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wifi, Router, Tv2, Signal, Camera } from "lucide-react";

const equipmentCategories = [
  {
    title: "Routeurs Fibre",
    description: "Routeurs haute performance pour votre connexion fibre",
    icon: Router,
    items: [
      {
        name: "Fiber Box",
        features: ["Haute qualité", "Solutions FTTH", "Technologie avancée", "Connexion haut débit fiable"],
        testId: "fiber-box"
      },
      {
        name: "FiberBox Pro",
        features: ["Prêt à l'emploi", "Emballage d'origine", "Performance optimale", "Fiabilité garantie"],
        testId: "fiberbox-pro"
      },
      {
        name: "FiberBox Pro Max",
        features: ["Terminal réseau optique", "Environnements avancés", "Support premium", "Usage professionnel"],
        testId: "fiberbox-pro-max"
      }
    ]
  },
  {
    title: "Mesh WiFi",
    description: "Couverture WiFi complète sans zones mortes",
    icon: Wifi,
    items: [
      {
        name: "Mesh WiFi System",
        features: ["Couverture jusqu'à 500m²", "100+ appareils simultanés", "WiFi 6 ultra-rapide", "Gestion via app mobile"],
        testId: "mesh-wifi"
      }
    ]
  },
  {
    title: "Caméras de Sécurité",
    description: "Surveillance 24/7 pour votre tranquillité",
    icon: Camera,
    items: [
      {
        name: "Caméra HD 1080p",
        features: ["Vision nocturne infrarouge", "Détection de mouvement", "Stockage cloud sécurisé", "Accès mobile à distance"],
        testId: "camera-hd"
      },
      {
        name: "Caméra 4K Ultra HD",
        features: ["Résolution 4K", "Vision nocturne avancée", "Détection intelligente", "Enregistrement continu"],
        testId: "camera-4k"
      }
    ]
  },
  {
    title: "Hotspots 4G LTE",
    description: "Internet mobile où que vous soyez",
    icon: Signal,
    items: [
      {
        name: "Hotspot Mobile",
        features: ["Jusqu'à 20 appareils", "Batterie 6 heures", "Système Indoor/Outdoor", "Connexion 4G LTE"],
        testId: "hotspot-mobile"
      }
    ]
  },
  {
    title: "Décodeurs TV",
    description: "Profitez de TeleHaiti sur grand écran",
    icon: Tv2,
    items: [
      {
        name: "Décodeur TeleHaiti",
        features: ["Compatible Smart TV", "FireTV & décodeurs", "Application mobile", "Streaming haute qualité"],
        testId: "decoder-telehaiti"
      }
    ]
  }
];

export default function Equipements() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        badge="Équipements Premium"
        title="Équipements & Appareils"
        subtitle="Découvrez notre sélection d'équipements de qualité supérieure pour maximiser votre expérience Access Haiti."
        primaryCta={{
          label: "Voir Tous les Appareils",
          href: "#equipment"
        }}
        secondaryCta={{
          label: "Contactez-nous",
          href: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20%C3%A9quipements%20d'Access%20Haiti."
        }}
      />

      <section id="equipment" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-20">
            {equipmentCategories.map((category, idx) => (
              <div key={idx}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                    <category.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-foreground">{category.title}</h2>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {category.items.map((item, itemIdx) => (
                    <Card key={itemIdx} className="hover-elevate" data-testid={`card-${item.testId}`}>
                      <CardHeader>
                        <div className="aspect-square bg-muted rounded-lg flex items-center justify-center mb-4">
                          <category.icon className="w-16 h-16 text-muted-foreground" />
                        </div>
                        <h3 className="font-bold text-xl text-foreground" data-testid={`text-${item.testId}-name`}>
                          {item.name}
                        </h3>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {item.features.map((feature, featureIdx) => (
                            <li key={featureIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="w-1.5 h-1.5 rounded-full bg-chart-3 mt-1.5 flex-shrink-0"></span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full" asChild data-testid={`button-contact-${item.testId}`}>
                          <a href={`https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20${item.name}%20d'Access%20Haiti.`} target="_blank" rel="noopener noreferrer">
                            Contactez-nous
                          </a>
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Wifi className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Installation Professionnelle Incluse
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Tous nos équipements viennent avec une installation professionnelle gratuite et une garantie de 2 ans. Notre équipe technique s'assure que tout fonctionne parfaitement.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button variant="default" size="lg" asChild data-testid="button-schedule-install">
              <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'installation%20professionnelle%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Planifier Installation</a>
            </Button>
            <Button variant="outline" size="lg" asChild data-testid="button-support">
              <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20support%20technique%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Support Technique</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
