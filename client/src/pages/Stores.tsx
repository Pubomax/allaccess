import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Phone, Clock, Search } from "lucide-react";

interface Store {
  name: string;
  address: string;
  city: string;
  phone?: string;
  email?: string;
  hours: string;
  days: string;
  lat?: number;
  lng?: number;
}

export default function Stores() {
  const [searchQuery, setSearchQuery] = useState("");

  const slugify = (text: string) => {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const stores: Store[] = [
    {
      name: "Siège Principal",
      address: "60 Rue Geffrard",
      city: "Pétion-Ville",
      phone: "+509 2812-6000 / 2998-6000",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Sam",
      lat: 18.5125,
      lng: -72.2852
    },
    {
      name: "Centre Commercial Tanis Jumelle",
      address: "Routes de Frère",
      city: "Port-au-Prince",
      phone: "+509 2812-6000 / 2998-6000",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Dim"
    },
    {
      name: "Champs-de-Mars",
      address: "Champs-de-Mars",
      city: "Port-au-Prince",
      phone: "+509 2812-6000 / 2998-6000",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Dim"
    },
    {
      name: "Route de Delmas",
      address: "Route de Delmas",
      city: "Port-au-Prince",
      phone: "+509 2812-6000 Ext: (3063)",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Dim"
    },
    {
      name: "Carrefour Fleuriot",
      address: "Carrefour Fleuriot (Tabarre)",
      city: "Port-au-Prince",
      phone: "+509 2812-6000 / +509 3725-1978",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Dim"
    },
    {
      name: "Rue Capois",
      address: "14 angle rue Romain & Rue Capois",
      city: "Port-au-Prince",
      phone: "+509 2812-6000 / 2998-6000",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Sam"
    },
    {
      name: "Route de Carrefour",
      address: "Route de Carrefour (Lamatin 52)",
      city: "Port-au-Prince",
      phone: "+509 3710-0817",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Sam"
    },
    {
      name: "Pétion-Ville - Rue Faubert",
      address: "20, Rue Faubert En face Tirezone",
      city: "Pétion-Ville",
      phone: "+509 2812-6000 / 2998-6000",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Dim"
    },
    {
      name: "Pétion-Ville - Clerveaux",
      address: "37, angle rues Clerveaux et Villate",
      city: "Pétion-Ville",
      phone: "+509 2812-6000 / 2998-6000",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Dim"
    },
    {
      name: "Avenue Panamericaine",
      address: "84, Avenue Panamericaine",
      city: "Pétion-Ville",
      phone: "+509 2813-1234",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Dim"
    },
    {
      name: "Saint-Marc",
      address: "Angle Rue Louverture & Chavannes",
      city: "Saint-Marc, Artibonite",
      phone: "+509 3793-2727",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Dim"
    },
    {
      name: "Gonaïves",
      address: "78, rue Louverture",
      city: "Gonaïves, Artibonite",
      phone: "+509 2812-6000 / 2948-2121",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Dim"
    },
    {
      name: "Mirebalais",
      address: "83, Blvd Jean Jacques Dessalines",
      city: "Mirebalais, Centre",
      hours: "09:30 AM - 06:30 PM",
      days: "Lun - Sam"
    },
    {
      name: "Hinche",
      address: "#83, Rue Jean Jacques Dessalines",
      city: "Hinche, Centre",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Sam"
    },
    {
      name: "Les Cayes",
      address: "99, Rue Nicolas Geffrard",
      city: "Cayes, Sud",
      phone: "+509 2813-8722 / 3710-9493",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Sam"
    },
    {
      name: "Petit-Goâve",
      address: "Route National #2, après Sous-Commissariat",
      city: "Petit-Goâve, Ouest",
      phone: "+509 2813-8722 / 3739-7692",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Dim"
    },
    {
      name: "Jérémie",
      address: "10, Rue Hortensius Merlet",
      city: "Jérémie, Grand'Anse",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Sam"
    },
    {
      name: "Port-de-Paix",
      address: "Blvd Jovenel Moise (local super Market)",
      city: "Port-de-Paix, Nord-Ouest",
      hours: "08:00 AM - 05:00 PM",
      days: "Lun - Sam"
    }
  ];

  const filteredStores = stores.filter(store =>
    store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    store.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    store.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedStores = filteredStores.reduce((acc, store) => {
    const region = store.city.split(',')[store.city.split(',').length - 1]?.trim() || store.city;
    if (!acc[region]) {
      acc[region] = [];
    }
    acc[region].push(store);
    return acc;
  }, {} as Record<string, Store[]>);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="py-24 bg-gradient-to-br from-primary/90 to-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="text-stores-title">
            Nos Magasins Access Haiti
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto" data-testid="text-stores-subtitle">
            Trouvez le magasin Access Haiti le plus proche de vous partout en Haïti
          </p>
          <div className="max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Rechercher par ville ou adresse..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg bg-background text-foreground"
                data-testid="input-store-search"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <Card className="bg-card">
              <CardContent className="p-6">
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <iframe
                    src="https://www.google.com/maps/d/embed?mid=1X8vPZE7v1JD8VN5YXxZqXRMxKGOXwJE&ehbc=2E312F"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    className="rounded-lg"
                    title="Access Haiti Stores Map"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {Object.entries(groupedStores).map(([region, regionStores]) => (
            <div key={region} className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground" data-testid={`heading-region-${slugify(region)}`}>{region}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regionStores.map((store) => {
                  const storeId = slugify(`${region}-${store.name}-${store.address}`);
                  return (
                    <Card key={storeId} className="hover-elevate" data-testid={`card-store-${storeId}`}>
                      <CardHeader>
                        <CardTitle className="text-xl flex items-start gap-2">
                          <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                          <span data-testid={`text-store-name-${storeId}`}>{store.name}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="text-sm">
                          <p className="font-medium text-foreground" data-testid={`text-store-address-${storeId}`}>{store.address}</p>
                          <p className="text-muted-foreground" data-testid={`text-store-city-${storeId}`}>{store.city}</p>
                        </div>
                        
                        {store.phone && (
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                            <a 
                              href={`tel:${store.phone.split('/')[0].trim()}`} 
                              className="text-foreground hover:text-primary transition-colors"
                              data-testid={`link-store-phone-${storeId}`}
                            >
                              {store.phone}
                            </a>
                          </div>
                        )}

                        {store.email && (
                          <div className="text-sm">
                            <a 
                              href={`mailto:${store.email}`} 
                              className="text-primary hover:underline"
                              data-testid={`link-store-email-${storeId}`}
                            >
                              {store.email}
                            </a>
                          </div>
                        )}

                        <div className="flex items-start gap-2 text-sm">
                          <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium text-foreground" data-testid={`text-store-hours-${storeId}`}>{store.hours}</p>
                            <p className="text-muted-foreground" data-testid={`text-store-days-${storeId}`}>{store.days}</p>
                          </div>
                        </div>

                        <Button 
                          asChild 
                          variant="outline" 
                          className="w-full mt-4"
                          data-testid={`button-directions-${storeId}`}
                        >
                          <a 
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address + ', ' + store.city)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MapPin className="w-4 h-4 mr-2" />
                            Obtenir l'itinéraire
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}

          {filteredStores.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground" data-testid="text-no-stores-found">
                Aucun magasin trouvé pour "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6" data-testid="text-help-title">
            Besoin d'aide pour choisir un plan?
          </h2>
          <p className="text-xl text-muted-foreground mb-8" data-testid="text-help-subtitle">
            Visitez l'un de nos magasins et nos experts vous conseilleront gratuitement
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild data-testid="button-contact-whatsapp">
              <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20obtenir%20des%20informations%20sur%20les%20magasins%20Access%20Haiti." target="_blank" rel="noopener noreferrer">
                Contactez-nous sur WhatsApp
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild data-testid="button-call-support">
              <a href="tel:+50928126000">
                Appelez: 2812-6000
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
