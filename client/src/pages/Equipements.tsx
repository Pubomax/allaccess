import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wifi, Smartphone, Router, Tv2, Signal } from "lucide-react";

const equipmentCategories = [
  {
    title: "Routeurs Fibre",
    description: "Routeurs haute performance pour votre connexion fibre",
    icon: Router,
    items: [
      {
        name: "Routeur WiFi 6 Ultra",
        price: "$199.99",
        features: ["WiFi 6 (802.11ax)", "Jusqu'à 3 Gbps", "Couverture 250m²", "8 appareils"],
        testId: "router-wifi6-ultra"
      },
      {
        name: "Routeur Mesh Dual-Band",
        price: "$149.99",
        features: ["WiFi 5 (802.11ac)", "Jusqu'à 1.7 Gbps", "Système mesh", "6 appareils"],
        testId: "router-mesh-dual"
      }
    ]
  },
  {
    title: "Téléphones Mobiles",
    description: "Smartphones compatibles 4G LTE",
    icon: Smartphone,
    items: [
      {
        name: "Smartphone 5G Pro",
        price: "$699.99",
        features: ["Écran 6.7\" AMOLED", "128GB stockage", "5000mAh batterie", "Triple caméra 48MP"],
        testId: "phone-5g-pro"
      },
      {
        name: "Smartphone 4G Essential",
        price: "$299.99",
        features: ["Écran 6.5\" LCD", "64GB stockage", "4000mAh batterie", "Double caméra 13MP"],
        testId: "phone-4g-essential"
      }
    ]
  },
  {
    title: "Hotspots Mobiles",
    description: "Partagez votre connexion 4G LTE",
    icon: Signal,
    items: [
      {
        name: "Hotspot 4G LTE Pro",
        price: "$129.99",
        features: ["Jusqu'à 15 appareils", "Batterie 8 heures", "Écran tactile", "WiFi 5"],
        testId: "hotspot-pro"
      },
      {
        name: "Hotspot 4G Compact",
        price: "$79.99",
        features: ["Jusqu'à 8 appareils", "Batterie 6 heures", "Design compact", "WiFi 4"],
        testId: "hotspot-compact"
      }
    ]
  },
  {
    title: "Décodeurs TV",
    description: "Profitez de Télehaiti sur grand écran",
    icon: Tv2,
    items: [
      {
        name: "Décodeur 4K HDR",
        price: "$179.99",
        features: ["4K Ultra HD", "HDR10+", "Enregistrement 500GB", "Guide TV 14 jours"],
        testId: "decoder-4k-hdr"
      },
      {
        name: "Décodeur HD Standard",
        price: "$99.99",
        features: ["Full HD 1080p", "Enregistrement 250GB", "Guide TV 7 jours", "2 tuners"],
        testId: "decoder-hd"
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
                        <p className="text-3xl font-bold text-primary" data-testid={`text-${item.testId}-price`}>
                          {item.price}
                        </p>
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
                        <Button className="w-full" data-testid={`button-buy-${item.testId}`}>
                          Acheter Maintenant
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
