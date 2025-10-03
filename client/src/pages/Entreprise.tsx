import { useLanguage } from '@/contexts/LanguageContext';
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Phone, Shield, Wifi, Network, CheckCircle, Award, Clock, Zap } from "lucide-react";

export default function Entreprise() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Camera,
      title: t('business.services.cameras.title') as string,
      description: t('business.services.cameras.desc') as string,
      cta: t('business.services.cameras.cta') as string,
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20cam%C3%A9ras%20de%20s%C3%A9curit%C3%A9%20pour%20entreprise%20d'Access%20Haiti.",
    },
    {
      icon: Phone,
      title: t('business.services.voip.title') as string,
      description: t('business.services.voip.desc') as string,
      cta: t('business.services.voip.cta') as string,
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20solutions%20VoIP%20pour%20entreprise%20d'Access%20Haiti.",
    },
    {
      icon: Shield,
      title: t('business.services.firewall.title') as string,
      description: t('business.services.firewall.desc') as string,
      cta: t('business.services.firewall.cta') as string,
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20solutions%20de%20s%C3%A9curit%C3%A9%20r%C3%A9seau%20pour%20entreprise%20d'Access%20Haiti.",
    },
    {
      icon: Wifi,
      title: t('business.services.internet.title') as string,
      description: t('business.services.internet.desc') as string,
      cta: t('business.services.internet.cta') as string,
      isInternet: true,
    },
    {
      icon: Network,
      title: t('business.services.cabling.title') as string,
      description: t('business.services.cabling.desc') as string,
      cta: t('business.services.cabling.cta') as string,
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20solutions%20de%20c%C3%A2blage%20r%C3%A9seau%20pour%20entreprise%20d'Access%20Haiti.",
    },
  ];

  const solutions = [
    {
      title: t('business.solutions.small.title') as string,
      description: t('business.solutions.small.desc') as string,
      features: t('business.solutions.small.features') as string[],
      cta: t('business.solutions.small.cta') as string,
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20solutions%20pour%20petites%20entreprises%20d'Access%20Haiti.",
    },
    {
      title: t('business.solutions.medium.title') as string,
      description: t('business.solutions.medium.desc') as string,
      features: t('business.solutions.medium.features') as string[],
      cta: t('business.solutions.medium.cta') as string,
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20solutions%20pour%20moyennes%20entreprises%20d'Access%20Haiti.",
    },
    {
      title: t('business.solutions.large.title') as string,
      description: t('business.solutions.large.desc') as string,
      features: t('business.solutions.large.features') as string[],
      cta: t('business.solutions.large.cta') as string,
      whatsappUrl: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20solutions%20pour%20grandes%20entreprises%20d'Access%20Haiti.",
    },
  ];

  const whyChoose = [
    {
      icon: Award,
      title: t('business.why.certified.title') as string,
      description: t('business.why.certified.desc') as string,
    },
    {
      icon: Clock,
      title: t('business.why.support.title') as string,
      description: t('business.why.support.desc') as string,
    },
    {
      icon: Zap,
      title: t('business.why.response.title') as string,
      description: t('business.why.response.desc') as string,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        title={t('business.hero.title') as string}
        subtitle={t('business.hero.subtitle') as string}
        primaryCta={{
          label: t('business.hero.cta') as string,
          href: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20solutions%20Business%20d'Access%20Haiti."
        }}
      />

      {/* Services Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('business.services.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('business.services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <Card key={idx} className="hover-elevate">
                <CardHeader>
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  {service.isInternet ? (
                    <Button asChild className="w-full" data-testid={`button-service-${idx}`}>
                      <a href="/internet">{service.cta}</a>
                    </Button>
                  ) : (
                    <Button 
                      asChild 
                      variant="outline" 
                      className="w-full" 
                      data-testid={`button-service-${idx}`}
                    >
                      <a href={service.whatsappUrl} target="_blank" rel="noopener noreferrer">
                        {service.cta}
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions for Different Business Sizes */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('business.solutions.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('business.solutions.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutions.map((solution, idx) => (
              <Card key={idx} className="hover-elevate">
                <CardHeader>
                  <CardTitle className="text-2xl mb-3">{solution.title}</CardTitle>
                  <p className="text-muted-foreground">{solution.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {solution.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    asChild 
                    className="w-full" 
                    data-testid={`button-solution-${idx}`}
                  >
                    <a href={solution.whatsappUrl} target="_blank" rel="noopener noreferrer">
                      {solution.cta}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('business.why.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('business.why.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChoose.map((item, idx) => (
              <Card key={idx} className="hover-elevate text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            {t('business.cta.title')}
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {t('business.cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              variant="secondary"
              data-testid="button-send-specs"
            >
              <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20obtenir%20un%20devis%20pour%20mes%20besoins%20d'entreprise." target="_blank" rel="noopener noreferrer">
                {t('business.cta.specs')}
              </a>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              data-testid="button-whatsapp-contact"
            >
              <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20obtenir%20un%20devis%20pour%20mes%20besoins%20d'entreprise." target="_blank" rel="noopener noreferrer">
                {t('business.cta.whatsapp')}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-24 bg-card">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t('business.quote.title')}
            </h2>
            <h3 className="text-2xl font-semibold text-primary mb-4">
              {t('business.quote.subtitle')}
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-2">
              {t('business.quote.desc')}
            </p>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              {t('business.quote.cta_text')}
            </p>
          </div>

          <div className="flex justify-center">
            <Button 
              asChild 
              size="lg"
              className="text-lg px-8"
              data-testid="button-contact-expert"
            >
              <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20souhaite%20obtenir%20un%20devis%20pour%20mes%20besoins%20d'entreprise." target="_blank" rel="noopener noreferrer">
                {t('business.hero.cta')}
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
