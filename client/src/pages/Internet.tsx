import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PricingCard from "@/components/PricingCard";
import CoverageChecker from "@/components/CoverageChecker";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import fiberImage from '@assets/generated_images/Fiber_optic_cables_glowing_10bfe084.png';
import routerImage from '@assets/generated_images/Modern_wireless_router_product_0e1d4d5c.png';
import hotspotImage from '@assets/generated_images/Mobile_hotspot_device_0cf9dd43.png';

export default function Internet() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        title="Passez à Access Haiti"
        subtitle="Fibre à partir de 55$/mois pour 100Mbps. Tous les forfaits Internet incluent Telehaiti. Sécurisez votre connexion fibre pour aussi peu que 10$/mois avec FiberGuard."
        primaryCta={{
          label: "Obtenir la fibre",
          href: "#plans"
        }}
        secondaryCta={{
          label: "Vérifier Couverture",
          href: "#coverage"
        }}
        imageSrc={fiberImage}
        imageAlt="Câbles fibre optique Access Haiti"
      />

      <section id="plans" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Fibre Optique
            </h2>
            <p className="text-xl text-muted-foreground">
              +Telehaiti inclus gratuitement.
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
              Équipements Fibre
            </h2>
            <p className="text-xl text-muted-foreground">
              Sélectionnez l'appareil Fibre parfait pour vos besoins<br />
              Choisissez une couverture Wi-Fi optimale adaptée à vos besoins à domicile et au bureau.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={routerImage}
                  alt="Fiber Box"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">Fiber Box</h3>
                <p className="text-muted-foreground mb-6">
                  Une passerelle de haute qualité conçue pour les solutions FTTH, offrant une technologie avancée pour une connexion réseau haut débit fiable.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20Fiber%20Box%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-fiberbox"
                >
                  Plus d'infos →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={routerImage}
                  alt="FiberBox Pro"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">FiberBox Pro</h3>
                <p className="text-muted-foreground mb-6">
                  Tout neuf et prêt à l'emploi, cet article non ouvert et non endommagé est livré dans son emballage d'origine.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20FiberBox%20Pro%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-fiberbox-pro"
                >
                  Plus d'infos →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={routerImage}
                  alt="FiberBox Pro Max"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">FiberBox Pro Max</h3>
                <p className="text-muted-foreground mb-6">
                  Un terminal de réseau optique conforme conçu pour les environnements domestiques et professionnels avancés nécessitant un support premium.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20FiberBox%20Pro%20Max%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-fiberbox-pro-max"
                >
                  Plus d'infos →
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Internet + mobilité
            </h2>
            <p className="text-xl text-muted-foreground">
              à partir de 39$/mois. Tous les plans LTE incluent Telehaiti Everywhere™
            </p>
          </div>

          <div className="bg-background rounded-lg p-8 mb-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Internet rapide, mobilité et plus encore.</h3>
            <p className="text-xl text-muted-foreground">
              De plus, économisez jusqu'à 20% en regroupant avec le meilleur service TV.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-3xl font-bold mb-2">Basic</h3>
                  <div className="text-4xl font-bold text-primary mb-2">$39.99</div>
                  <p className="text-sm text-muted-foreground">Par mois + taxes</p>
                </div>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• 10 Mbps Téléchargement</li>
                  <li>• 1 Mbps Téléversement</li>
                  <li>• Taxes et équipement non inclus</li>
                  <li>• Disponible avec système Hotspot, Indoor ou Outdoor</li>
                </ul>
                <h4 className="font-bold mb-3">Caractéristiques de l'équipement</h4>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Jusqu'à 20 appareils connectés simultanément</li>
                  <li>• 6 heures d'autonomie après charge complète</li>
                  <li>• Garantie de 3 mois</li>
                </ul>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%204G%20LTE%20Basic%2010Mbps%20%C3%A0%2039.99%24%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2"
                  data-testid="button-lte-basic"
                >
                  Parler à un agent
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-3xl font-bold mb-2">Regular</h3>
                  <div className="text-4xl font-bold text-primary mb-2">$59.99</div>
                  <p className="text-sm text-muted-foreground">Par mois + taxes</p>
                </div>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• 15 Mbps Téléchargement</li>
                  <li>• 1 Mbps Téléversement</li>
                  <li>• Taxes et équipement non inclus</li>
                  <li>• Disponible avec système Hotspot, Indoor ou Outdoor</li>
                </ul>
                <h4 className="font-bold mb-3">Caractéristiques de l'équipement</h4>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Jusqu'à 20 appareils connectés simultanément</li>
                  <li>• 6 heures d'autonomie après charge complète</li>
                  <li>• Garantie de 3 mois</li>
                </ul>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%204G%20LTE%20Regular%2015Mbps%20%C3%A0%2059.99%24%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2"
                  data-testid="button-lte-regular"
                >
                  Parler à un agent
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-3xl font-bold mb-2">Premium</h3>
                  <div className="text-4xl font-bold text-primary mb-2">$89.99</div>
                  <p className="text-sm text-muted-foreground">Par mois + taxes</p>
                </div>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• 20 Mbps Téléchargement</li>
                  <li>• 1.5 Mbps Téléversement</li>
                  <li>• Taxes et équipement non inclus</li>
                  <li>• Disponible avec système Hotspot, Indoor ou Outdoor</li>
                </ul>
                <h4 className="font-bold mb-3">Caractéristiques de l'équipement</h4>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Jusqu'à 20 appareils connectés simultanément</li>
                  <li>• 6 heures d'autonomie après charge complète</li>
                  <li>• Garantie de 3 mois</li>
                </ul>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%204G%20LTE%20Premium%2020Mbps%20%C3%A0%2089.99%24%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2"
                  data-testid="button-lte-premium"
                >
                  Parler à un agent
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Équipements 4GLTE
            </h2>
            <p className="text-xl text-muted-foreground">
              Choisissez l'appareil 4GLTE dont vous avez besoin.<br />
              Choisissez votre appareil 4G LTE, boostez votre connexion et découvrez la différence aujourd'hui!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={hotspotImage}
                  alt="Hotspot"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">Hotspot</h3>
                <p className="text-muted-foreground mb-4">
                  Utilisez ce Hotspot pour rester connecté en déplacement.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Restez connecté où que vous alliez, de votre voiture à tout espace public. Profitez de vitesses fulgurantes et partagez la connectivité avec jusqu'à 8 amis.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20Hotspot%204G%20LTE%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-hotspot"
                >
                  Plus d'infos →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={hotspotImage}
                  alt="Indoor LTE"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">Indoor LTE</h3>
                <p className="text-muted-foreground mb-4">
                  Indoor LTE avec batterie intégrée et Wifi.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Cette solution tout-en-un offre une batterie de secours intégrée et une connectivité Wi-Fi, assurant un service ininterrompu et une couverture intérieure exceptionnelle.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'%C3%A9quipement%20Indoor%20LTE%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-indoor-lte"
                >
                  Plus d'infos →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={hotspotImage}
                  alt="Outdoor LTE"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">Outdoor LTE</h3>
                <p className="text-muted-foreground mb-4">
                  Outdoor LTE pour des solutions plus avancées.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Conçu pour des besoins avancés, cet appareil étend la couverture Wi-Fi flexible et VoIP/VoLTE, parfait pour des installations CPE extérieures complètes.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'%C3%A9quipement%20Outdoor%20LTE%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-outdoor-lte"
                >
                  Plus d'infos →
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="hover-elevate">
              <CardContent className="p-12 text-center">
                <h2 className="text-4xl font-bold mb-6">
                  Apportez votre propre équipement<br />
                  et profitez d'économies supplémentaires.
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Vous avez un ancien équipement de notre part ou d'un autre fournisseur?<br />
                  Pas de problème, nous avons ce qu'il vous faut.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20apporter%20mon%20propre%20%C3%A9quipement%20avec%20Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                  data-testid="button-bring-equipment"
                >
                  Parler à un expert
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-12 text-center">
                <h2 className="text-4xl font-bold mb-6">
                  Plus de couverture avec nos<br />
                  solutions AirFiber.
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Profitez d'Internet haute vitesse partout au pays.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20solutions%20AirFiber%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                  data-testid="button-airfiber"
                >
                  Parler à un expert
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Plans AirFiber
            </h2>
            <p className="text-xl text-muted-foreground">
              Solutions Internet sans fil haute vitesse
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
                "Maison connectée? Pas de problème. Nous avons ce qu'il vous faut. La meilleure connexion Internet tout-en-un sur le marché.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec paiement de 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20AirFiber%20Basic%2030Mbps%20%C3%A0%2060%24%20d'Access%20Haiti."
              data-testid="card-plan-airfiber-basic"
            />
            <PricingCard
              name="Access"
              price="75.90"
              subtitle="50Mbps"
              features={[
                "Maison connectée? Pas de problème. Nous avons ce qu'il vous faut. La meilleure connexion Internet tout-en-un sur le marché.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec paiement de 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20AirFiber%20Access%2050Mbps%20%C3%A0%2075.90%24%20d'Access%20Haiti."
              data-testid="card-plan-airfiber-access"
            />
            <PricingCard
              name="Streaming Plus"
              price="163.90"
              subtitle="125Mbps"
              features={[
                "Contrôlez votre divertissement à domicile avec facilité. Connectez plusieurs appareils et diffusez comme un pro.",
                "TCA non inclus",
                "Données illimitées",
                "Installation gratuite avec paiement de 3 mois d'avance",
                "Payez 6 mois et obtenez 1 mois gratuit, payez 12 mois et obtenez 2 mois gratuits",
                "Économisez jusqu'à 10% avec votre carte de crédit enregistrée"
              ]}
              ctaLabel="Parler à un agent"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20AirFiber%20Streaming%20Plus%20125Mbps%20%C3%A0%20163.90%24%20d'Access%20Haiti."
              data-testid="card-plan-airfiber-streaming"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Pas prêt à vous engager?
            </h2>
            <p className="text-2xl text-muted-foreground mb-8">
              Optez pour le prépayé avec Alèz.
            </p>
            <p className="text-xl text-muted-foreground mb-8">
              "San Kontra, San Bòdwo, San Pwoblèm."
            </p>
            <p className="text-lg text-muted-foreground mb-12">
              Utilisez le selfcare pour recharger votre compte.
            </p>
            <a
              href="https://topup.accesshaiti.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
              data-testid="link-topup"
            >
              Recharger
            </a>
          </div>

          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Plans Journaliers Alèz</h3>
            <p className="text-lg text-muted-foreground mb-8">
              Internet illimité quotidien sur le meilleur réseau 4G LTE d'Haïti - 10 Mbps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <h4 className="text-2xl font-bold mb-3">7 jours</h4>
                <div className="text-4xl font-bold text-primary mb-4">HTG 700</div>
                <ul className="text-sm text-muted-foreground space-y-3">
                  <li>10 Mbps</li>
                  <li>YouTube</li>
                  <li>Appels vidéo</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <h4 className="text-2xl font-bold mb-3">14 jours</h4>
                <div className="text-4xl font-bold text-primary mb-4">HTG 1,300</div>
                <ul className="text-sm text-muted-foreground space-y-3">
                  <li>10 Mbps</li>
                  <li>TeleHaiti App</li>
                  <li>Streaming</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate border-2 border-primary">
              <CardContent className="p-8 text-center">
                <div className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
                  POPULAIRE
                </div>
                <h4 className="text-2xl font-bold mb-3">30 jours</h4>
                <div className="text-4xl font-bold text-primary mb-4">HTG 2,500</div>
                <ul className="text-sm text-muted-foreground space-y-3">
                  <li>10 Mbps</li>
                  <li>8 utilisateurs</li>
                  <li>Live streaming</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Plans Volume Alèz</h3>
            <p className="text-lg text-muted-foreground mb-8">
              Valables 60 jours avec des vitesses allant jusqu'à 15 Mbps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-16">
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-bold mb-2">1.5 GB</h4>
                <div className="text-3xl font-bold text-primary mb-3">HTG 200</div>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>60 jours</li>
                  <li>15 Mbps</li>
                  <li>1 utilisateur</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-bold mb-2">4 GB</h4>
                <div className="text-3xl font-bold text-primary mb-3">HTG 500</div>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>60 jours</li>
                  <li>15 Mbps</li>
                  <li>YouTube</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate border-primary">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-bold mb-2">10 GB</h4>
                <div className="text-3xl font-bold text-primary mb-3">HTG 1,000</div>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>60 jours</li>
                  <li>15 Mbps</li>
                  <li>Téléchargements</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-bold mb-2">25 GB</h4>
                <div className="text-3xl font-bold text-primary mb-3">HTG 2,000</div>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>60 jours</li>
                  <li>15 Mbps</li>
                  <li>8 utilisateurs</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-bold mb-2">50 GB</h4>
                <div className="text-3xl font-bold text-primary mb-3">HTG 3,500</div>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>60 jours</li>
                  <li>15 Mbps</li>
                  <li>Live streaming</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="hover-elevate">
              <CardContent className="p-10">
                <h3 className="text-3xl font-bold mb-6">Forfaits journaliers</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  Profitez d'un accès illimité sur le meilleur réseau 4G LTE d'Haïti sans limite de données. Restez connecté tout le temps.
                </p>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Accès Internet illimité quotidien</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Aucune limite de données ou réduction de vitesse</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Vitesses 4G LTE partout au pays</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Parfait pour les besoins à court terme</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Aucun contrat requis</span>
                  </li>
                </ul>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20forfaits%20journaliers%20Pr%C3%A9pay%C3%A9s%20Al%C3%A8z%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2 w-full"
                  data-testid="button-daily-plans"
                >
                  En savoir plus
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-10">
                <h3 className="text-3xl font-bold mb-6">Forfaits volume</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  Payez pour ce dont vous avez vraiment besoin avec notre forfait volume. Profitez d'une vitesse fulgurante toute la journée.
                </p>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Choisissez votre volume de données</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Payez uniquement pour ce que vous utilisez</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Vitesses 4G LTE fulgurantes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Options d'utilisation flexibles</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Rechargez à tout moment</span>
                  </li>
                </ul>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20forfaits%20volume%20Pr%C3%A9pay%C3%A9s%20Al%C3%A8z%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2 w-full"
                  data-testid="button-volume-plans"
                >
                  En savoir plus
                </a>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Équipements Alèz</h3>
            <p className="text-lg text-muted-foreground mb-8">
              Choisissez votre appareil 4G LTE pour profiter des forfaits Alèz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="hover-elevate">
              <CardContent className="p-10">
                <div className="text-center mb-6">
                  <img
                    src={hotspotImage}
                    alt="Hotspot Mobile Alèz"
                    className="w-48 h-48 object-contain mx-auto mb-6"
                  />
                  <h3 className="text-3xl font-bold mb-2">Hotspot Mobile Alèz</h3>
                  <div className="text-4xl font-bold text-primary mb-2">HTG 4,000</div>
                </div>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Jusqu'à 8 utilisateurs connectés simultanément</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>6 heures d'autonomie après charge complète</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Promotion: 10GB gratuits inclus</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Portable et facile à utiliser</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Compatible avec tous les forfaits Alèz</span>
                  </li>
                </ul>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20Hotspot%20Mobile%20Al%C3%A8z%20%C3%A0%20HTG%204%2C000%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2 w-full"
                  data-testid="button-hotspot-alez"
                >
                  Acheter maintenant
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-10">
                <div className="text-center mb-6">
                  <img
                    src={hotspotImage}
                    alt="Indoor LTE Alèz"
                    className="w-48 h-48 object-contain mx-auto mb-6"
                  />
                  <h3 className="text-3xl font-bold mb-2">Indoor LTE Alèz</h3>
                  <div className="text-4xl font-bold text-primary mb-2">HTG 4,000</div>
                </div>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Batterie intégrée pour usage continu</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Jusqu'à 8 utilisateurs simultanés</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Idéal pour la maison ou le bureau</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Wi-Fi intégré</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Compatible avec tous les forfaits Alèz</span>
                  </li>
                </ul>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'Indoor%20LTE%20Al%C3%A8z%20%C3%A0%20HTG%204%2C000%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2 w-full"
                  data-testid="button-indoor-lte-alez"
                >
                  Acheter maintenant
                </a>
              </CardContent>
            </Card>
          </div>

          <div className="bg-background rounded-lg p-12 text-center">
            <h3 className="text-3xl font-bold mb-6">Pourquoi choisir Alèz?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mb-8">
              <div>
                <h4 className="text-xl font-bold mb-3">Aucun frais mensuel</h4>
                <p className="text-muted-foreground">
                  Utilisez votre internet autant que vous le souhaitez et quand vous le voulez. Payez seulement quand vous en avez besoin.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-3">Plans flexibles</h4>
                <p className="text-muted-foreground">
                  Des plans journaliers et volume adaptés à vos besoins. Changez de plan quand vous le souhaitez.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-3">Rapide et fiable</h4>
                <p className="text-muted-foreground">
                  Le service Alèz offre jusqu'à 10 Mbps pour les plans journaliers et 15 Mbps pour les plans volume.
                </p>
              </div>
            </div>
            <a
              href="https://topup.accesshaiti.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
              data-testid="button-alez-selfcare"
            >
              Accéder au Selfcare
            </a>
          </div>
        </div>
      </section>

      <section id="coverage" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <CoverageChecker />
        </div>
      </section>

      <Footer />
    </div>
  );
}
