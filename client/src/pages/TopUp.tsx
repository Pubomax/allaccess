import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Smartphone, DollarSign, Gift, MapPin, Building2 } from "lucide-react";
import { useState } from "react";

const rechargeAmounts = [
  { amount: "$10", bonus: "+$1 Gratuit", total: "$11", testId: "10" },
  { amount: "$20", bonus: "+$3 Gratuit", total: "$23", testId: "20" },
  { amount: "$50", bonus: "+$10 Gratuit", total: "$60", testId: "50", popular: true },
  { amount: "$100", bonus: "+$25 Gratuit", total: "$125", testId: "100" }
];

const rechargeLocations = [
  { name: "Port-au-Prince Centre", address: "Rue Pavée, Downtown", phone: "+509 2812-6000" },
  { name: "Delmas 18", address: "Avenue Jean-Paul II", phone: "+509 2812-6000" },
  { name: "Pétion-Ville", address: "Place Boyer", phone: "+509 2812-6000" },
  { name: "Cap-Haïtien", address: "Rue 17, Centre Ville", phone: "+509 2812-6000" }
];

export default function TopUp() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedAmount, setSelectedAmount] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        badge="Recharge Rapide"
        title="Rechargez Votre Compte"
        subtitle="Rechargez facilement votre compte prépayé en ligne, en magasin, ou via nos partenaires partout en Haïti."
        primaryCta={{
          label: "Recharger Maintenant",
          href: "#recharge"
        }}
        secondaryCta={{
          label: "Trouver un Magasin",
          href: "#locations"
        }}
      />

      <section id="recharge" className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Recharge en Ligne</h2>
            <p className="text-lg text-muted-foreground">
              Choisissez votre montant et profitez de bonus gratuits
            </p>
          </div>

          <Card className="mb-12">
            <CardHeader>
              <h3 className="text-2xl font-bold text-foreground">Sélectionnez Votre Montant</h3>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {rechargeAmounts.map((option) => (
                  <Card
                    key={option.testId}
                    className={`cursor-pointer hover-elevate active-elevate-2 relative ${
                      selectedAmount === option.amount ? "border-primary border-2" : ""
                    }`}
                    onClick={() => setSelectedAmount(option.amount)}
                    data-testid={`card-amount-${option.testId}`}
                  >
                    {option.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                        Populaire
                      </div>
                    )}
                    <CardContent className="p-6 text-center">
                      <p className="text-3xl font-bold text-foreground mb-1">{option.amount}</p>
                      <p className="text-sm text-chart-3 font-semibold mb-2">{option.bonus}</p>
                      <p className="text-xs text-muted-foreground">Total: {option.total}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="phone">Numéro de Téléphone</Label>
                  <div className="relative mt-2">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="phone"
                      placeholder="+509 1234-5678"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="pl-10"
                      data-testid="input-phone"
                    />
                  </div>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  disabled={!selectedAmount || !phoneNumber}
                  data-testid="button-submit-recharge"
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Procéder au Paiement
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">En Ligne</h3>
                <p className="text-sm text-muted-foreground">
                  Rechargez instantanément avec carte bancaire ou mobile money
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-6 h-6 text-chart-2" />
                </div>
                <h3 className="font-bold text-lg mb-2">En Magasin</h3>
                <p className="text-sm text-muted-foreground">
                  Visitez l'un de nos magasins partout en Haïti
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mx-auto mb-4">
                  <Gift className="w-6 h-6 text-chart-3" />
                </div>
                <h3 className="font-bold text-lg mb-2">Bonus Gratuit</h3>
                <p className="text-sm text-muted-foreground">
                  Recevez jusqu'à 25% de bonus sur chaque recharge
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="locations" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-foreground mb-4">Nos Magasins</h2>
            <p className="text-lg text-muted-foreground">
              Trouvez le magasin Access Haiti le plus proche
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rechargeLocations.map((location, idx) => (
              <Card key={idx} className="hover-elevate" data-testid={`card-location-${idx}`}>
                <CardHeader>
                  <Building2 className="w-10 h-10 text-primary mb-2" />
                  <h3 className="font-bold text-lg text-foreground">{location.name}</h3>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{location.address}</span>
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Smartphone className="w-4 h-4 flex-shrink-0" />
                    <span>{location.phone}</span>
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full" data-testid={`button-directions-${idx}`}>
                    Obtenir Directions
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <DollarSign className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Prépayé Sans Engagement
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Aucun contrat. Aucun frais caché. Rechargez quand vous voulez, utilisez ce dont vous avez besoin. C'est aussi simple que ça.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button variant="default" size="lg" asChild data-testid="button-see-plans">
              <a href="/mobile">Voir les Plans Mobile</a>
            </Button>
            <Button variant="outline" size="lg" asChild data-testid="button-contact">
              <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20recharger%20mes%20services%20pr%C3%A9pay%C3%A9s%20Access%20Haiti." target="_blank" rel="noopener noreferrer">Questions?</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
