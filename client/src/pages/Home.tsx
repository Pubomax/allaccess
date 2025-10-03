import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import PricingCard from "@/components/PricingCard";
import FeatureSection from "@/components/FeatureSection";
import DealCard from "@/components/DealCard";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wifi, Smartphone, Tv, Building2, Zap, Shield, Clock, Headphones, WifiIcon, TrendingUp, Radio, Globe, ShieldCheck, Server, Network, Cable } from "lucide-react";
import { useLanguage } from '@/contexts/LanguageContext';
import heroImage from '@assets/generated_images/Haitian_family_using_devices_fd6f8be7.png';
import fiberImage from '@assets/generated_images/Fiber_optic_cables_glowing_10bfe084.png';
import mobileImage from '@assets/generated_images/Smartphone_with_Haiti_landscape_d85a1e88.png';
import tvImage from '@assets/generated_images/Living_room_with_TV_f2ec6dfb.png';
import businessImage from '@assets/generated_images/Haiti_business_office_technology_0f0c8af8.png';
import routerImage from '@assets/generated_images/Modern_wireless_router_product_0e1d4d5c.png';

export default function Home() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        badge={t('home.hero.badge') as string}
        title={t('home.hero.title') as string}
        subtitle={t('home.hero.subtitle') as string}
        primaryCta={{
          label: t('home.hero.view_plans') as string,
          href: "/internet"
        }}
        secondaryCta={{
          label: t('home.hero.check_coverage') as string,
          href: "/couverture"
        }}
        imageSrc={heroImage}
        imageAlt="Famille haïtienne utilisant internet Access Haiti"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('home.services.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('home.services.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              title={t('home.services.fiber.title') as string}
              description={t('home.services.fiber.desc') as string}
              icon={Wifi}
              ctaLabel={t('home.services.explore') as string}
              ctaHref="/internet"
              imageSrc={fiberImage}
              accentColor="primary"
            />
            <ServiceCard
              title={t('home.services.mobile.title') as string}
              description={t('home.services.mobile.desc') as string}
              icon={Smartphone}
              ctaLabel={t('home.services.explore') as string}
              ctaHref="/mobile"
              imageSrc={mobileImage}
              accentColor="chart-2"
            />
            <ServiceCard
              title={t('home.services.tv.title') as string}
              description={t('home.services.tv.desc') as string}
              icon={Tv}
              ctaLabel={t('home.services.explore') as string}
              ctaHref="/tv"
              imageSrc={tvImage}
              accentColor="chart-3"
            />
            <ServiceCard
              title={t('home.services.business.title') as string}
              description={t('home.services.business.desc') as string}
              icon={Building2}
              ctaLabel={t('home.services.explore') as string}
              ctaHref="/affaires"
              imageSrc={businessImage}
              accentColor="primary"
            />
          </div>
        </div>
      </section>

      {/* Section: What Unlimited Really Means */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('home.unlimited.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('home.unlimited.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate" data-testid="card-unlimited-fiber">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{t('home.unlimited.fiber.title')}</h3>
                <p className="text-muted-foreground">
                  {t('home.unlimited.fiber.desc')}
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-unlimited-mobility">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-chart-2/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{t('home.unlimited.mobility.title')}</h3>
                <p className="text-muted-foreground">
                  {t('home.unlimited.mobility.desc')}
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-unlimited-wifi">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-chart-3/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <WifiIcon className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{t('home.unlimited.wifi.title')}</h3>
                <p className="text-muted-foreground">
                  {t('home.unlimited.wifi.desc')}
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-unlimited-tv">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Tv className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{t('home.unlimited.tv.title')}</h3>
                <p className="text-muted-foreground">
                  {t('home.unlimited.tv.desc')}
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild data-testid="button-go-unlimited">
              <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20forfaits%20illimit%C3%A9s%20Access%20Haiti%20(Fiber%2C%20Mobile%2C%20WiFi%2C%20TV)." target="_blank" rel="noopener noreferrer">
                {t('home.unlimited.cta')}
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('home.plans.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('home.plans.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard
              name={t('home.plans.fiber_100.name') as string}
              price="55"
              features={t('home.plans.fiber_100.features') as string[]}
              ctaLabel={t('home.plans.choose') as string}
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20forfait%20Fiber%20100Mbps%20%C3%A0%2055%24%20d'Access%20Haiti."
            />
            <PricingCard
              name={t('home.plans.all_access.name') as string}
              price="69"
              badge={t('home.plans.all_access.badge') as string}
              highlighted
              features={t('home.plans.all_access.features') as string[]}
              ctaLabel={t('home.plans.choose') as string}
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20forfait%20All%20Access%20%C3%A0%2069%24%20d'Access%20Haiti."
            />
            <PricingCard
              name={t('home.plans.mobile.name') as string}
              price="39.99"
              features={t('home.plans.mobile.features') as string[]}
              ctaLabel={t('home.plans.choose') as string}
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20forfait%20Mobile%204G%20LTE%20%C3%A0%2039.99%24%20d'Access%20Haiti."
            />
          </div>
        </div>
      </section>

      {/* Section: Access Haiti Prepaid */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-background to-chart-2/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                {t('home.prepaid.title')}
              </h2>
              <p className="text-2xl text-primary font-bold mb-4">
                {t('home.prepaid.tagline')}
              </p>
              <p className="text-xl text-muted-foreground mb-4 italic">
                {t('home.prepaid.slogan')}
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                {t('home.prepaid.translation')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild data-testid="button-prepaid-internet">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'Internet%20Pr%C3%A9pay%C3%A9%20Al%C3%A8z%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">
                    {t('home.prepaid.internet')}
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild data-testid="button-prepaid-tv">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20la%20TV%20Pr%C3%A9pay%C3%A9e%20TeleHaiti%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">
                    {t('home.prepaid.tv')}
                  </a>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <Radio className="w-10 h-10 text-primary mb-3" />
                  <h4 className="font-bold text-foreground mb-2">{t('home.prepaid.no_contract.title')}</h4>
                  <p className="text-sm text-muted-foreground">{t('home.prepaid.no_contract.desc')}</p>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <Zap className="w-10 h-10 text-primary mb-3" />
                  <h4 className="font-bold text-foreground mb-2">{t('home.prepaid.unlimited.title')}</h4>
                  <p className="text-sm text-muted-foreground">{t('home.prepaid.unlimited.desc')}</p>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <WifiIcon className="w-10 h-10 text-primary mb-3" />
                  <h4 className="font-bold text-foreground mb-2">{t('home.prepaid.fast.title')}</h4>
                  <p className="text-sm text-muted-foreground">{t('home.prepaid.fast.desc')}</p>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <Shield className="w-10 h-10 text-primary mb-3" />
                  <h4 className="font-bold text-foreground mb-2">{t('home.prepaid.flexible.title')}</h4>
                  <p className="text-sm text-muted-foreground">{t('home.prepaid.flexible.desc')}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <FeatureSection
        title={t('home.why.title') as string}
        subtitle={t('home.why.subtitle') as string}
        features={[
          {
            icon: Zap,
            title: t('home.why.speed.title') as string,
            description: t('home.why.speed.desc') as string
          },
          {
            icon: Shield,
            title: t('home.why.reliable.title') as string,
            description: t('home.why.reliable.desc') as string
          },
          {
            icon: Clock,
            title: t('home.why.fast_install.title') as string,
            description: t('home.why.fast_install.desc') as string
          },
          {
            icon: Headphones,
            title: t('home.why.support.title') as string,
            description: t('home.why.support.desc') as string
          },
          {
            icon: WifiIcon,
            title: t('home.why.coverage.title') as string,
            description: t('home.why.coverage.desc') as string
          },
          {
            icon: TrendingUp,
            title: t('home.why.no_contract.title') as string,
            description: t('home.why.no_contract.desc') as string
          }
        ]}
      />

      {/* Section: Network Security Consultation */}
      <section className="py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('home.security.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              {t('home.security.subtitle')}
            </p>
            <Button size="lg" asChild data-testid="button-contact-expert">
              <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20consulter%20un%20expert%20en%20s%C3%A9curit%C3%A9%20r%C3%A9seau%20Access%20Haiti." target="_blank" rel="noopener noreferrer">
                {t('home.security.cta')}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Section: Business Solutions */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('home.business.title')}
            </h2>
            <p className="text-xl text-muted-foreground">
              {t('home.business.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate" data-testid="card-broadband">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Cable className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {t('home.business.broadband.title')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('home.business.broadband.desc')}
                </p>
                <Button variant="outline" size="sm" asChild data-testid="button-learn-broadband">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20services%20Business%20Broadband%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">
                    {t('home.business.learn_more')}
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-business-continuity">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-chart-2/10 rounded-full flex items-center justify-center mb-4">
                  <ShieldCheck className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {t('home.business.continuity.title')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('home.business.continuity.desc')}
                </p>
                <Button variant="outline" size="sm" asChild data-testid="button-learn-continuity">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20services%20Business%20Continuity%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">
                    {t('home.business.learn_more')}
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-managed-it">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-chart-3/10 rounded-full flex items-center justify-center mb-4">
                  <Server className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {t('home.business.managed_it.title')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('home.business.managed_it.desc')}
                </p>
                <Button variant="outline" size="sm" asChild data-testid="button-learn-managed-it">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20services%20Managed%20IT%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">
                    {t('home.business.learn_more')}
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-network-security">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Network className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {t('home.business.security.title')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('home.business.security.desc')}
                </p>
                <Button variant="outline" size="sm" asChild data-testid="button-learn-security">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20services%20Network%20Security%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">
                    {t('home.business.learn_more')}
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('home.deals.title')}
            </h2>
            <p className="text-xl text-muted-foreground">
              {t('home.deals.subtitle')}
            </p>
          </div>
          
          <div className="space-y-6">
            <DealCard
              badge={t('home.deals.free_install.badge') as string}
              title={t('home.deals.free_install.title') as string}
              description={t('home.deals.free_install.desc') as string}
              ctaLabel={t('home.deals.free_install.cta') as string}
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'offre%20d'installation%20gratuite%20Access%20Haiti."
              imageSrc={routerImage}
            />
            <DealCard
              badge={t('home.deals.pay_6.badge') as string}
              title={t('home.deals.pay_6.title') as string}
              description={t('home.deals.pay_6.desc') as string}
              ctaLabel={t('home.deals.pay_6.cta') as string}
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20l'offre%20'Payez%206%20mois%2C%20obtenez%201%20mois%20gratuit'%20d'Access%20Haiti."
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
