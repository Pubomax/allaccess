import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PricingCard from "@/components/PricingCard";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Tv, Smartphone, Globe, Play, Wifi, MonitorPlay, Radio, Trophy, Baby, Film, Star } from "lucide-react";
import tvImage from '@assets/generated_images/Living_room_with_TV_f2ec6dfb.png';
import { Button } from "@/components/ui/button";

export default function TV() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        title="Du divertissement qui vous suit partout"
        subtitle="Où que vous soyez, le meilleur du divertissement vous accompagne. Plongez dans l'univers des émissions TV locales et internationales, films et sports en direct les mieux notés—diffusés directement sur vos appareils préférés. Avec notre service, votre prochaine aventure n'est qu'à un clic de lecture."
        primaryCta={{
          label: "S'inscrire maintenant",
          href: "#plans"
        }}
        imageSrc={tvImage}
        imageAlt="Service TV TeleHaiti"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Forfaits Prépayés faits pour vous
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Avec la technologie la plus récente, profitez du service de divertissement le plus flexible et accessible.<br />
              Les meilleures émissions TV, films et sports locaux et internationaux disponibles dès maintenant sur vos appareils préférés.
            </p>
          </div>

          <div className="bg-background rounded-lg p-8 mb-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Le meilleur prépayé pour la télévision.</h3>
            <p className="text-xl text-muted-foreground">
              Découvrez la télévision comme jamais auparavant en Haïti. Une qualité d'image époustouflante désormais associée à une flexibilité de paiement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <PricingCard
              name="Relax"
              price="1000"
              currency="HTG "
              period=""
              features={[
                "Profitez de plus de 52 chaînes pendant 30 jours, incluant TV et Radio",
                "TV + Radios",
                "Taxes non incluses"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20TeleHaiti%20Relax%20(52%20cha%C3%AEnes)%20%C3%A0%201000%20HTG%20d'Access%20Haiti."
              data-testid="card-prepaid-relax"
            />
            <PricingCard
              name="Relax Pro"
              price="2700"
              currency="HTG "
              period=""
              badge="Populaire"
              highlighted
              features={[
                "Profitez de plus de 99 chaînes pendant 30 jours, incluant TV et Radio",
                "TV + Radios",
                "Taxes non incluses"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20TeleHaiti%20Relax%20Pro%20(99%20cha%C3%AEnes)%20%C3%A0%202700%20HTG%20d'Access%20Haiti."
              data-testid="card-prepaid-relax-pro"
            />
            <PricingCard
              name="Relax Max"
              price="4000"
              currency="HTG "
              period=""
              features={[
                "Profitez de plus de 124 chaînes pendant 30 jours, incluant TV et Radio",
                "TV + Radios",
                "Taxes non incluses"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20TeleHaiti%20Relax%20Max%20(124%20cha%C3%AEnes)%20%C3%A0%204000%20HTG%20d'Access%20Haiti."
              data-testid="card-prepaid-relax-max"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Diffusez, regardez et ne manquez plus rien
            </h2>
            <p className="text-xl text-muted-foreground">
              Quatre technologies, une expérience de divertissement fluide partout
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Tv className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">La télévision où que vous soyez</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Profitez de vos matchs et émissions préférés où que vous soyez. Disponible sur tous les appareils comme les smart TV, FireTV et décodeurs. Commencez en deux étapes faciles : téléchargez et inscrivez-vous.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-chart-2/10 rounded-lg">
                    <Radio className="w-8 h-8 text-chart-2" />
                  </div>
                  <h3 className="text-2xl font-bold">Plus de 60 ans d'expérience de Telehaiti</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  En tant que première entreprise de diffusion dans les Caraïbes, l'engagement de Telehaiti envers l'amélioration constante est au cœur de notre mission de fournir quotidiennement des services de qualité supérieure. Découvrez la TV sans fil à son meilleur.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-chart-3/10 rounded-lg">
                    <MonitorPlay className="w-8 h-8 text-chart-3" />
                  </div>
                  <h3 className="text-2xl font-bold">Débloquez un monde de contenu avec l'IPTV</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Découvrez la meilleure qualité d'image de l'industrie. Notre service IPTV offre des visuels époustouflants pour rehausser votre divertissement à domicile.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-chart-4/10 rounded-lg">
                    <Wifi className="w-8 h-8 text-chart-4" />
                  </div>
                  <h3 className="text-2xl font-bold">Deux en un</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Passez sans effort de la télévision sans fil traditionnelle à l'IPTV de pointe. Notre boîtier hybride fusionne les deux technologies en une expérience simplifiée.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <Card className="hover-elevate bg-primary/5 border-primary/20">
            <CardContent className="p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl font-bold mb-4">Découvrez le forfait WiFoot</h2>
                  <p className="text-2xl text-muted-foreground mb-6">
                    Le forfait sportif le plus complet pour les vrais fans de football
                  </p>
                  <div className="space-y-4 mb-8">
                    <p className="text-lg"><strong>14 chaînes sportives</strong></p>
                    <p className="text-muted-foreground">
                      Toutes les grandes ligues européennes, nord et sud-américaines où que vous alliez et sur tous vos appareils préférés.
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-primary">500 HTG</span>
                  </div>
                  <p className="text-muted-foreground mb-2">Pour 30 jours + taxes et équipement</p>
                  <p className="text-sm text-muted-foreground mb-6">*Fiber ou Air Fiber requis</p>
                  <a
                    href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20forfait%20WiFoot%20(14%20cha%C3%AEnes%20sportives)%20%C3%A0%20500%20HTG%20d'Access%20Haiti."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                    data-testid="button-wifoot"
                  >
                    Voir les détails du forfait →
                  </a>
                </div>
                <div className="flex items-center justify-center">
                  <div className="p-8 bg-background rounded-lg">
                    <Trophy className="w-48 h-48 text-primary" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="plans" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              TeleHaiti Wireless
            </h2>
            <p className="text-xl text-muted-foreground">
              avec 14 HD incluses
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            <PricingCard
              name="Alpha"
              subtitle="Pour débuter"
              price="300"
              currency="HTG "
              period="/mois"
              features={[
                "24 chaînes",
                "TCA non incluse"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20TeleHaiti%20Wireless%20Alpha%20(24%20cha%C3%AEnes)%20%C3%A0%20300%20HTG%2Fmois%20d'Access%20Haiti."
              data-testid="card-wireless-alpha"
            />
            <PricingCard
              name="Leger"
              subtitle="Pour la famille"
              price="500"
              currency="HTG "
              period="/mois"
              features={[
                "61 chaînes",
                "TCA non incluse"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20TeleHaiti%20Wireless%20Leger%20(61%20cha%C3%AEnes)%20%C3%A0%20500%20HTG%2Fmois%20d'Access%20Haiti."
              data-testid="card-wireless-leger"
            />
            <PricingCard
              name="Super"
              subtitle="Fait pour vous"
              price="1200"
              currency="HTG "
              period="/mois"
              badge="Populaire"
              highlighted
              features={[
                "94 chaînes",
                "TCA non incluse"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20TeleHaiti%20Wireless%20Super%20(94%20cha%C3%AEnes)%20%C3%A0%201200%20HTG%2Fmois%20d'Access%20Haiti."
              data-testid="card-wireless-super"
            />
            <PricingCard
              name="Ultra"
              subtitle="Plus de demandes"
              price="2200"
              currency="HTG "
              period="/mois"
              features={[
                "106 chaînes",
                "TCA non incluse"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20TeleHaiti%20Wireless%20Ultra%20(106%20cha%C3%AEnes)%20%C3%A0%202200%20HTG%2Fmois%20d'Access%20Haiti."
              data-testid="card-wireless-ultra"
            />
            <PricingCard
              name="Best"
              subtitle="Fait pour vous"
              price="2800"
              currency="HTG "
              period="/mois"
              features={[
                "126 chaînes",
                "TCA non incluse"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20TeleHaiti%20Wireless%20Best%20(126%20cha%C3%AEnes)%20%C3%A0%202800%20HTG%2Fmois%20d'Access%20Haiti."
              data-testid="card-wireless-best"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <Card className="hover-elevate">
            <CardContent className="p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl font-bold mb-4">
                    Le meilleur de Telehaiti avec le forfait Full
                  </h2>
                  <p className="text-xl text-muted-foreground mb-6">
                    Le forfait inclut les forfaits Premium, Disney et Discovery
                  </p>
                  <div className="mb-8">
                    <p className="text-3xl font-bold mb-2">138 chaînes</p>
                    <p className="text-muted-foreground">
                      Ne manquez jamais un match, une émission ou un film que vous aimez. Optez pour notre forfait Full dès maintenant à un excellent prix.
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-primary">HTG 3500</span>
                  </div>
                  <p className="text-muted-foreground mb-2">Par mois + taxes et équipement</p>
                  <p className="text-sm text-muted-foreground mb-6">*Forfait Fiber ou Air Fiber spécifique requis</p>
                  <a
                    href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20forfait%20Full%20(138%20cha%C3%AEnes%20avec%20Premium%2FDisney%2FDiscovery)%20%C3%A0%203500%20HTG%2Fmois%20d'Access%20Haiti."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                    data-testid="button-full-plan"
                  >
                    S'inscrire maintenant →
                  </a>
                </div>
                <div className="bg-background rounded-lg p-8">
                  <h3 className="text-2xl font-bold mb-6">Le forfait inclut :</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Star className="w-6 h-6 text-primary shrink-0" />
                      <span className="text-muted-foreground">Chaînes premium (HBO, Cinemax)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Baby className="w-6 h-6 text-chart-2 shrink-0" />
                      <span className="text-muted-foreground">Forfait Disney</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="w-6 h-6 text-chart-3 shrink-0" />
                      <span className="text-muted-foreground">Chaînes Discovery</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Play className="w-6 h-6 text-chart-4 shrink-0" />
                      <span className="text-muted-foreground">Toutes les chaînes locales et internationales</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Forfait Internet + TV
            </h2>
            <p className="text-xl text-muted-foreground">
              avec le meilleur réseau Fiber
            </p>
          </div>

          <div className="bg-card rounded-lg p-8 mb-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Obtenez plus, payez moins</h3>
            <p className="text-xl text-muted-foreground">
              Économisez jusqu'à 30 $ par mois avec nos solutions Fiber TV sur le meilleur réseau Fiber en Haïti.<br />
              TeleHaiti est le divertissement à domicile le plus avancé que vous verrez jamais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingCard
              name="Go"
              price="9.99"
              features={[
                "Par mois avec",
                "94 chaînes",
                "Taxes non incluses"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20bundle%20Internet%2BTV%20Go%20(94%20cha%C3%AEnes)%20%C3%A0%209.99%24%20d'Access%20Haiti."
              data-testid="card-bundle-go"
            />
            <PricingCard
              name="Flex"
              price="19.99"
              badge="Populaire"
              highlighted
              features={[
                "Par mois avec",
                "126 chaînes",
                "Taxes non incluses"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20bundle%20Internet%2BTV%20Flex%20(126%20cha%C3%AEnes)%20%C3%A0%2019.99%24%20d'Access%20Haiti."
              data-testid="card-bundle-flex"
            />
            <PricingCard
              name="Premier"
              price="29.99"
              features={[
                "Par mois avec",
                "138 chaînes",
                "Taxes non incluses"
              ]}
              ctaLabel="S'inscrire maintenant"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20bundle%20Internet%2BTV%20Premier%20(138%20cha%C3%AEnes)%20%C3%A0%2029.99%24%20d'Access%20Haiti."
              data-testid="card-bundle-premier"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <Card className="hover-elevate bg-gradient-to-br from-primary/10 to-chart-2/10 border-primary/20">
            <CardContent className="p-12">
              <div className="text-center mb-8">
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                  Regardez plus avec le forfait Full+
                </h2>
                <p className="text-xl text-muted-foreground mb-6">
                  Le forfait inclut toutes les chaînes locales et internationales du monde entier
                </p>
                <div className="mb-8">
                  <p className="text-5xl font-bold mb-2">174 chaînes</p>
                  <p className="text-lg text-muted-foreground">
                    Disponible uniquement avec notre service IPTV, profitez de plus de 170 chaînes avec plus de 70 contenus HD
                  </p>
                </div>
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-6xl font-bold text-primary">$39.99</span>
                </div>
                <p className="text-muted-foreground mb-2">Par mois + taxes et équipement</p>
                <p className="text-sm text-muted-foreground mb-8">*Forfait Fiber ou Air Fiber spécifique requis</p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20forfait%20Full%2B%20IPTV%20(174%20cha%C3%AEnes)%20%C3%A0%2039.99%24%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-12 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                  data-testid="button-full-plus"
                >
                  S'inscrire maintenant
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Forfaits Internationaux
            </h2>
            <p className="text-xl text-muted-foreground">
              Haïti avec vous partout
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Le meilleur du contenu haïtien et français</h3>
                <p className="text-muted-foreground">
                  Chaînes haïtiennes et françaises exclusives avec des fonctionnalités uniques que vous ne trouverez nulle part ailleurs.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Ne manquez rien d'Haïti</h3>
                <p className="text-muted-foreground">
                  Découvrez Timeshift et l'enregistrement. Regardez n'importe quelle émission passée ou programmez des enregistrements en un seul clic.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Profitez ensemble, simultanément</h3>
                <p className="text-muted-foreground">
                  Permettez à vos amis et membres de votre famille de profiter de la meilleure télévision d'Haïti partout dans le monde, sur tous les appareils.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <a
              href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20forfaits%20internationaux%20TeleHaiti%20d'Access%20Haiti."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-primary hover:underline text-lg font-semibold"
              data-testid="link-international-details"
            >
              Plus de détails →
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Forfaits faits pour vous
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Forfait Sports</h3>
                <p className="text-muted-foreground mb-6">
                  Maximisez votre expérience du forfait Sports. Nous couvrons tous les sports et tous les grands championnats du monde.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20forfait%20Sports%20TeleHaiti%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary hover:underline font-semibold"
                  data-testid="link-sports-package"
                >
                  Voir les chaînes →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-lg bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <Baby className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="text-xl font-bold mb-3">Forfait Enfants</h3>
                <p className="text-muted-foreground mb-6">
                  Du contenu français à l'anglais, assurez la sécurité de vos enfants avec nous. Nous offrons également un contrôle parental sur certains appareils.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20forfait%20Enfants%20TeleHaiti%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-chart-2 hover:underline font-semibold"
                  data-testid="link-kids-package"
                >
                  Voir les chaînes →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-lg bg-chart-3/10 flex items-center justify-center mx-auto mb-4">
                  <Film className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="text-xl font-bold mb-3">Forfait Films</h3>
                <p className="text-muted-foreground mb-6">
                  Telehaiti redéfinit le divertissement à domicile. Profitez des meilleurs films directement depuis votre salon.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20forfait%20Films%20TeleHaiti%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-chart-3 hover:underline font-semibold"
                  data-testid="link-movie-package"
                >
                  Voir les chaînes →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-lg bg-chart-4/10 flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-chart-4" />
                </div>
                <h3 className="text-xl font-bold mb-3">Films Premium</h3>
                <p className="text-muted-foreground mb-6">
                  Contenu premium de HBO et Cinemax. Telehaiti offre les meilleures émissions aux meilleurs prix.
                </p>
                <a
                  href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20forfait%20Films%20Premium%20(HBO%2FCinemax)%20TeleHaiti%20d'Access%20Haiti."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-chart-4 hover:underline font-semibold"
                  data-testid="link-premium-package"
                >
                  Voir les chaînes →
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
