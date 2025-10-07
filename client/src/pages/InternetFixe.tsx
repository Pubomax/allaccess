import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PricingCard from "@/components/PricingCard";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Wifi, Network, Zap } from "lucide-react";
import fiberImage from '@assets/generated_images/Fiber_optic_cables_glowing_10bfe084.png';
import routerImage from '@assets/generated_images/Modern_wireless_router_product_0e1d4d5c.png';

export default function InternetFixe() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        title="Internet Fixe Access Haiti"
        subtitle="Solutions internet haute vitesse pour votre maison ou bureau. Fibre Optique et AirFiber avec couverture complète Mesh WiFi."
        primaryCta={{
          label: "Voir les Plans",
          href: "#plans"
        }}
        secondaryCta={{
          label: "Contactez-nous",
          href: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'Internet%20Fixe%20d'Access%20Haiti."
        }}
        imageSrc={fiberImage}
        imageAlt="Internet Fixe Access Haiti"
      />

      <section id="plans" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Fibre Optique
            </h2>
            <p className="text-xl text-muted-foreground">
              Internet ultra-rapide par fibre optique avec Telehaiti inclus
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingCard
              name="Pro"
              price="70"
              subtitle="150Mbps"
              features={[
                "Contrôlez votre divertissement à domicile avec facilité. Connectez plusieurs appareils et diffusez comme un pro.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Fiber%20Pro%20150Mbps%20%C3%A0%2070%24%20d'Access%20Haiti."
              data-testid="card-plan-pro"
            />
            <PricingCard
              name="Advance"
              price="120"
              subtitle="250Mbps"
              badge="Recommandé"
              highlighted
              features={[
                "Maison connectée? Pas de problème. Nous avons ce qu'il vous faut. La meilleure connexion Internet tout-en-un sur le marché.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Fiber%20Advance%20250Mbps%20%C3%A0%20120%24%20d'Access%20Haiti."
              data-testid="card-plan-advance"
            />
            <PricingCard
              name="Biz"
              price="200"
              subtitle="400Mbps"
              features={[
                "À la maison ou au bureau, profitez d'une vitesse fulgurante. Meilleure connexion pour les entreprises à domicile.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Fiber%20Biz%20400Mbps%20%C3%A0%20200%24%20d'Access%20Haiti."
              data-testid="card-plan-biz"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              AirFiber Plans
            </h2>
            <p className="text-xl text-muted-foreground">
              Internet sans fil haute vitesse pour une couverture étendue
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingCard
              name="Basic"
              price="60"
              subtitle="30Mbps"
              badge="Meilleur rapport qualité-prix"
              highlighted
              features={[
                "Maison connectée ? Aucun problème. Nous vous couvrons. La meilleure connexion Internet tout-en-un sur le marché.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec paiement anticipé de 3 mois",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20AirFiber%20Basic%20(30Mbps%20-%20%2460%2Fmois)%20d'Access%20Haiti."
              data-testid="card-plan-airfiber-basic"
            />
            <PricingCard
              name="Access"
              price="75.90"
              subtitle="50Mbps"
              features={[
                "Maison connectée ? Aucun problème. Nous vous couvrons. La meilleure connexion Internet tout-en-un sur le marché.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec paiement anticipé de 3 mois",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20AirFiber%20Access%20(50Mbps%20-%20%2475.90%2Fmois)%20d'Access%20Haiti."
              data-testid="card-plan-airfiber-access"
            />
            <PricingCard
              name="Streaming Plus"
              price="163.90"
              subtitle="125Mbps"
              features={[
                "Contrôlez votre divertissement à domicile en toute simplicité. Connectez plusieurs appareils et diffusez comme un pro.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec paiement anticipé de 3 mois",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20AirFiber%20Streaming%20Plus%20(125Mbps%20-%20%24163.90%2Fmois)%20d'Access%20Haiti."
              data-testid="card-plan-airfiber-streaming"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Système Mesh WiFi
            </h2>
            <p className="text-xl text-muted-foreground">
              Couverture WiFi complète dans toute votre maison
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            <Card className="hover-elevate">
              <CardContent className="p-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <Wifi className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-3xl font-bold">Mesh WiFi Premium</h3>
                </div>
                <p className="text-lg text-muted-foreground mb-6">
                  Éliminez les zones mortes WiFi avec notre système mesh intelligent qui assure une couverture uniforme dans toute votre maison ou bureau.
                </p>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Couverture jusqu'à 500m² avec 3 unités</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Network className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Connexion simultanée de 100+ appareils</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Wifi className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>WiFi 6 pour des vitesses ultra-rapides</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Zap className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>Configuration automatique et gestion via app mobile</span>
                  </li>
                </ul>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20syst%C3%A8me%20Mesh%20WiFi%20Premium%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2"
                  data-testid="button-mesh-wifi"
                >
                  Commander Maintenant
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-10">
                <img
                  src={routerImage}
                  alt="Système Mesh WiFi"
                  className="w-full h-64 object-contain mb-8"
                />
                <h3 className="text-2xl font-bold mb-4">Pourquoi choisir Mesh WiFi?</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></div>
                    <span><strong>Signal stable partout:</strong> Gardez une connexion forte dans chaque pièce</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></div>
                    <span><strong>Roaming transparent:</strong> Passez d'une pièce à l'autre sans coupure</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></div>
                    <span><strong>Sécurité renforcée:</strong> Chiffrement WPA3 pour protéger votre réseau</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></div>
                    <span><strong>Évolutif:</strong> Ajoutez des unités supplémentaires selon vos besoins</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="hover-elevate bg-primary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">
                Offre spéciale: Mesh WiFi gratuit avec Fiber Biz
              </h3>
              <p className="text-lg text-muted-foreground">
                Abonnez-vous au plan Fiber Biz et recevez un système Mesh WiFi Premium gratuitement!
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
