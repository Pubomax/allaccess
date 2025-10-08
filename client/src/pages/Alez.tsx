import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import hotspotImage from '@assets/generated_images/Mobile_hotspot_device_0cf9dd43.png';

export default function Alez() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl lg:text-7xl font-bold mb-6">
            "San Kontra, San <span className="text-red-600">Bòdwo</span>, San Pwoblèm."
          </h1>
          <p className="text-2xl mb-8">
            Achetez votre hotspot mobile et recevez gratuitement 10GB d'internet<br />
            valable jusqu'à 60 jours sur le meilleur réseau LTE d'Haiti
          </p>
          <a
            href="https://topup.accesshaiti.net"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border-2 border-white bg-transparent hover:bg-white hover:text-black transition-colors px-8 py-4 text-lg font-bold"
          >
            Essayez Alèz
          </a>
        </div>
      </section>

      {/* Plans Journaliers Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Plans Journaliers Alèz
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Internet illimité quotidien sur le meilleur réseau 4G LTE d'Haïti - 10 Mbps
            </p>
            <p className="text-lg text-muted-foreground">
              Avec des vitesses allant jusqu'à 10 Mbps, restez toujours en contrôle de votre consommation grâce à l'internet prépayé de Access Haiti: Alèz.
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

          <Card className="hover-elevate">
            <CardContent className="p-10">
              <h3 className="text-3xl font-bold mb-6 text-center">Forfaits journaliers</h3>
              <p className="text-lg text-muted-foreground mb-8 text-center">
                Profitez d'un accès illimité sur le meilleur réseau 4G LTE d'Haïti sans limite de données. Restez connecté tout le temps.
              </p>
              <ul className="space-y-3 text-muted-foreground mb-8 max-w-2xl mx-auto">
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
              <div className="text-center">
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20forfaits%20journaliers%20Pr%C3%A9pay%C3%A9s%20Al%C3%A8z%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-3 font-semibold hover-elevate active-elevate-2"
                >
                  Parler à un agent
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Plans Volume Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Plans Volume Alèz
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Valables 60 jours avec des vitesses allant jusqu'à 15 Mbps
            </p>
            <p className="text-lg text-muted-foreground">
              Décidez vous même de votre utilisation Internet grâce à nos Plans Volume sur le meilleur réseau LTE d'Haiti.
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

            <Card className="hover-elevate border-2 border-primary">
              <CardContent className="p-6 text-center">
                <div className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
                  POPULAIRE
                </div>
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

          <Card className="hover-elevate">
            <CardContent className="p-10">
              <h3 className="text-3xl font-bold mb-6 text-center">Forfaits volume</h3>
              <p className="text-lg text-muted-foreground mb-8 text-center">
                Payez pour ce dont vous avez vraiment besoin avec notre forfait volume. Profitez d'une vitesse fulgurante toute la journée.
              </p>
              <ul className="space-y-3 text-muted-foreground mb-8 max-w-2xl mx-auto">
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
              <div className="text-center">
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20forfaits%20volume%20Pr%C3%A9pay%C3%A9s%20Al%C3%A8z%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-3 font-semibold hover-elevate active-elevate-2"
                >
                  Parler à un agent
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Équipements Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Équipements Alèz
            </h2>
            <p className="text-xl text-muted-foreground">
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
                    <span><strong>Promotion: 10GB gratuits inclus</strong></span>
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
                >
                  Acheter maintenant
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pourquoi Choisir Alèz Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Pourquoi choisir Alèz?
            </h2>
            <p className="text-xl text-muted-foreground">
              Alèz le service prépayé de Access Haiti vous permet de jouir d'une flexibilité de paiement et de l'internet illimité sur le meilleur réseau LTE d'Haiti.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="hover-elevate border-2">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Aucun frais mensuel</h3>
                <p className="text-muted-foreground">
                  Utilisez votre internet autant que vous le souhaitez et quand vous le voulez. Payez seulement quand vous en avez besoin. Vous n'êtes attaché à aucun frais mensuel.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate border-2">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Des plans flexibles</h3>
                <p className="text-muted-foreground">
                  Des plans journaliers allant jusqu'à 30 jours et des plans volumes sont disponibles. Changez de plans quand vous le souhaitez.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate border-2">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Rapide</h3>
                <p className="text-muted-foreground">
                  Le service Alèz offre jusqu'à 10 Mbps download pour les plans journaliers et 15 Mbps pour les plans volumes.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-background rounded-lg p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Comment accéder à votre compte?</h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
              Vous aurez besoin d'un dispositif compatible <strong>WIFI</strong>, tels que <strong>tablette</strong>, <strong>Smartphone</strong>, <strong>ordinateur</strong>; Puis allez sur le site <strong className="text-primary">selfcare.accesshaiti.net</strong>, insérez le numéro de la carte SIM prépayé ou votre email, puis le mot de passe.
            </p>
            <a
              href="https://topup.accesshaiti.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
            >
              Accéder au Selfcare
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
