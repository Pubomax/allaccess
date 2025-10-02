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
        subtitle="Solutions internet haute vitesse pour votre maison ou bureau. Fiber Optic et AirFiber avec couverture complète Mesh WiFi."
        primaryCta={{
          label: "Voir les Plans",
          href: "#plans"
        }}
        secondaryCta={{
          label: "Contactez-nous",
          href: "/contact"
        }}
        imageSrc={fiberImage}
        imageAlt="Internet Fixe Access Haiti"
      />

      <section id="plans" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Fiber Optic
            </h2>
            <p className="text-xl text-muted-foreground">
              Internet ultra-rapide par fibre optique avec Telehaiti inclus
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PricingCard
              name="Pro"
              price="70"
              subtitle="150Mbps"
              features={[
                "Control your entertainment at home with ease. Connect multiple devices and still stream like a pro.",
                "TCA not included",
                "Unlimited Data",
                "Get free installation with 3 months in advance",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your credit card on file"
              ]}
              ctaLabel="Talk to an Agent"
              ctaHref="/contact"
              data-testid="card-plan-fiber-pro"
            />
            <PricingCard
              name="Advance"
              price="120"
              subtitle="250Mbps"
              badge="Recommandé"
              highlighted
              features={[
                "Connected home? No problem. We got you covered. The best all around internet connection in the market.",
                "TCA not included",
                "Unlimited Data",
                "Get free installation with 3 months in advance",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your credit card on file"
              ]}
              ctaLabel="Talk to an Agent"
              ctaHref="/contact"
              data-testid="card-plan-fiber-advance"
            />
            <PricingCard
              name="Biz"
              price="200"
              subtitle="400Mbps"
              features={[
                "At home or at your office, experience blazing speed. Best connection for home-based business.",
                "TCA not included",
                "Unlimited Data",
                "Get free installation with 3 months in advance",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your credit card on file"
              ]}
              ctaLabel="Talk to an Agent"
              ctaHref="/contact"
              data-testid="card-plan-fiber-biz"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Pro - Plan features</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Get up to 50Mbps upload with no data cap</li>
                  <li>• 2 year price guarantee</li>
                  <li>• Telehaiti plan Go included</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Best usage</h4>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Smooth 4K video streaming</li>
                  <li>• Fast online gaming</li>
                  <li>• Large file downloads and uploads</li>
                  <li>• Multiple device connectivity</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Comes with</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Free Telehaiti Everywhere</li>
                  <li>• 50% OFF on third service</li>
                  <li>• *Free install</li>
                  <li>• VIP support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Advance - Plan features</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Get up to 75Mbps upload with no data cap</li>
                  <li>• 2 year price guarantee</li>
                  <li>• Telehaiti plan Flex included</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Best usage</h4>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Video conferencing and remote work</li>
                  <li>• Seamless video conferencing</li>
                  <li>• Rapid large file transfers</li>
                  <li>• Reliable home automation and IoT devices</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Comes with</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Free Telehaiti Everywhere</li>
                  <li>• 50% OFF on third service</li>
                  <li>• *Free install</li>
                  <li>• VIP support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Biz - Plan features</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Get up to 100Mbps upload with no data cap</li>
                  <li>• 2 year price guarantee</li>
                  <li>• Telehaiti plan Best included</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Best usage</h4>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Ultra-HD 4K/8K streaming</li>
                  <li>• Remote work and video conferencing</li>
                  <li>• Hosting web servers</li>
                  <li>• Real-time data analytics</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Comes with</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Free Telehaiti Everywhere</li>
                  <li>• 50% OFF on third service</li>
                  <li>• *Free install</li>
                  <li>• VIP support</li>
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
              badge="Best value"
              highlighted
              features={[
                "Connected home? No problem. We've got you covered. The best all-around internet connection on the market.",
                "TCA not included",
                "Unlimited Data",
                "Receive complimentary installation with a 3-month advance payment",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your credit card on file"
              ]}
              ctaLabel="Talk to an Agent"
              ctaHref="/contact"
              data-testid="card-plan-airfiber-basic"
            />
            <PricingCard
              name="Access"
              price="75.90"
              subtitle="50Mbps"
              features={[
                "Connected home? No problem. We've got you covered. The best all-around internet connection on the market.",
                "TCA not included",
                "Unlimited Data",
                "Receive complimentary installation with a 3-month advance payment",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your credit card on file"
              ]}
              ctaLabel="Talk to an Agent"
              ctaHref="/contact"
              data-testid="card-plan-airfiber-access"
            />
            <PricingCard
              name="Streaming Plus"
              price="163.90"
              subtitle="125Mbps"
              features={[
                "Control your entertainment at home with ease. Connect multiple devices and still stream like a pro.",
                "TCA not included",
                "Unlimited Data",
                "Receive complimentary installation with a 3-month advance payment",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your credit card on file"
              ]}
              ctaLabel="Talk to an Agent"
              ctaHref="/contact"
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
                  href="/contact"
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
                  alt="Mesh WiFi System"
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
