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
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PricingCard
              name="Home Starter"
              price="55"
              subtitle="100Mbps DL / 30Mbps UL"
              features={[
                "Parfait pour débuter avec la fibre. Navigation fluide et streaming de qualité.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Fibre%20Home%20Starter%20(100Mbps%20-%20%2455%2Fmois)%20d'Access%20Haiti."
              data-testid="card-plan-fiber-home-starter"
            />
            <PricingCard
              name="Home Pro"
              price="77"
              subtitle="150Mbps DL / 50Mbps UL"
              features={[
                "Contrôlez votre divertissement à domicile en toute simplicité. Connectez plusieurs appareils et diffusez comme un pro.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Fibre%20Home%20Pro%20(150Mbps%20-%20%2477%2Fmois)%20d'Access%20Haiti."
              data-testid="card-plan-fiber-home-pro"
            />
            <PricingCard
              name="Home Advanced"
              price="132"
              subtitle="250Mbps DL / 75Mbps UL"
              badge="Recommandé"
              highlighted
              features={[
                "Maison connectée ? Aucun problème. Nous vous couvrons. La meilleure connexion Internet tout-en-un sur le marché.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Fibre%20Home%20Advanced%20(250Mbps%20-%20%24132%2Fmois)%20d'Access%20Haiti."
              data-testid="card-plan-fiber-home-advanced"
            />
            <PricingCard
              name="Fiber Biz"
              price="220"
              subtitle="400Mbps DL / 100Mbps UL"
              features={[
                "À la maison ou au bureau, profitez d'une vitesse fulgurante. Meilleure connexion pour les entreprises à domicile.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Fiber%20Biz%20(400Mbps%20-%20%24220%2Fmois)%20d'Access%20Haiti."
              data-testid="card-plan-fiber-biz"
            />
            <PricingCard
              name="Fiber Biz Pro"
              price="330"
              subtitle="600Mbps DL / 150Mbps UL"
              features={[
                "Puissance professionnelle pour les entreprises exigeantes. Performances exceptionnelles garanties.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Fiber%20Biz%20Pro%20(600Mbps%20-%20%24330%2Fmois)%20d'Access%20Haiti."
              data-testid="card-plan-fiber-biz-pro"
            />
            <PricingCard
              name="Fiber Biz Advanced"
              price="550"
              subtitle="1000Mbps DL / 200Mbps UL"
              badge="Ultra Performance"
              features={[
                "Le summum de la performance. 1 Gigabit pour les besoins les plus exigeants.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20Fiber%20Biz%20Advanced%20(1000Mbps%20-%20%24550%2Fmois)%20d'Access%20Haiti."
              data-testid="card-plan-fiber-biz-advanced"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Home Starter - Caractéristiques du plan</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Jusqu'à 30Mbps téléversement avec données illimitées</li>
                  <li>• Garantie de prix de 2 ans</li>
                  <li>• Plan Telehaiti Go inclus</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Meilleure utilisation</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Navigation web fluide</li>
                  <li>• Streaming HD</li>
                  <li>• Réseaux sociaux</li>
                  <li>• Travail bureautique</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Home Pro - Caractéristiques du plan</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Jusqu'à 50Mbps en téléversement sans limite de données</li>
                  <li>• Garantie de prix de 2 ans</li>
                  <li>• Plan Telehaiti Go inclus</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Meilleure utilisation</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Streaming vidéo 4K fluide</li>
                  <li>• Jeux en ligne rapides</li>
                  <li>• Téléchargements de gros fichiers</li>
                  <li>• Connectivité multi-appareils</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Home Advanced - Caractéristiques du plan</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Jusqu'à 75Mbps en téléversement sans limite de données</li>
                  <li>• Garantie de prix de 2 ans</li>
                  <li>• Plan Telehaiti Flex inclus</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Meilleure utilisation</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Vidéoconférence et télétravail</li>
                  <li>• Streaming multi-appareils</li>
                  <li>• Transferts de gros fichiers</li>
                  <li>• Domotique et IoT</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Fiber Biz - Caractéristiques du plan</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Jusqu'à 100Mbps en téléversement sans limite de données</li>
                  <li>• Garantie de prix de 2 ans</li>
                  <li>• Plan Telehaiti Best inclus</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Meilleure utilisation</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Streaming Ultra-HD 4K/8K</li>
                  <li>• Télétravail et visioconférence</li>
                  <li>• Hébergement de serveurs</li>
                  <li>• Analyse de données</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Fiber Biz Pro - Caractéristiques du plan</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Jusqu'à 150Mbps téléversement avec données illimitées</li>
                  <li>• Garantie de prix de 2 ans</li>
                  <li>• Plan Telehaiti Best inclus</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Meilleure utilisation</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Entreprises moyennes/grandes</li>
                  <li>• Cloud computing</li>
                  <li>• Sauvegarde temps réel</li>
                  <li>• Collaboration avancée</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Fiber Biz Advanced - Caractéristiques du plan</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Jusqu'à 200Mbps téléversement avec données illimitées</li>
                  <li>• Garantie de prix de 2 ans</li>
                  <li>• Plan Telehaiti Premier inclus</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Meilleure utilisation</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Grandes entreprises</li>
                  <li>• Streaming pro 4K/8K</li>
                  <li>• Infrastructure critique</li>
                  <li>• Bande passante maximale</li>
                </ul>
              </CardContent>
            </Card>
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
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-bold text-primary">$150</span>
                  <span className="text-muted-foreground">installation unique</span>
                </div>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20syst%C3%A8me%20Mesh%20WiFi%20Premium%20(%24150)%20d'Access%20Haiti."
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
