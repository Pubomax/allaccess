import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Globe, Camera, Shield, Network, Headphones, Zap, Lock } from "lucide-react";
import businessImage from '@assets/generated_images/Haiti_business_office_technology_0f0c8af8.png';
import { Link } from "wouter";

export default function Business() {
  const services = [
    {
      title: "IP Fixes",
      description: "Adresses IP statiques dédiées pour vos serveurs et services critiques",
      icon: Network,
      features: ["IPv4 statique", "Bande passante garantie", "Support 24/7", "SLA 99.9%"]
    },
    {
      title: "Caméras de Surveillance",
      description: "Solutions de sécurité vidéo avec stockage cloud et accès à distance",
      icon: Camera,
      features: ["Caméras HD/4K", "Stockage cloud", "Accès mobile", "Détection mouvement"]
    },
    {
      title: "Réseaux Privés",
      description: "VPN et réseaux privés virtuels pour connecter plusieurs sites",
      icon: Lock,
      features: ["VPN site-à-site", "Tunnel sécurisé", "Connexion multi-sites", "Chiffrement avancé"]
    },
    {
      title: "Gestion IT",
      description: "Services de gestion et maintenance informatique complète",
      icon: Shield,
      features: ["Support technique", "Maintenance réseau", "Monitoring 24/7", "Gestion équipement"]
    }
  ];

  const benefits = [
    { icon: Zap, title: "Performance Garantie", description: "SLA 99.9% de disponibilité" },
    { icon: Headphones, title: "Support Dédié", description: "Équipe dédiée disponible 24/7" },
    { icon: Shield, title: "Sécurité Renforcée", description: "Protection contre les menaces" },
    { icon: Globe, title: "Connectivité Globale", description: "Accès international fiable" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        badge="Solutions Entreprise"
        title="Solutions pour Entreprises"
        subtitle="Services Internet et IT professionnels pour votre entreprise. IP fixes, caméras de surveillance, réseaux privés et support dédié."
        primaryCta={{
          label: "Demander un Devis",
          href: "#contact"
        }}
        secondaryCta={{
          label: "Voir les Services",
          href: "#services"
        }}
        imageSrc={businessImage}
        imageAlt="Solutions business Access Haiti"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Pourquoi Choisir Access Haiti?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Des solutions fiables pour les entreprises haïtiennes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, idx) => (
              <Card key={idx} className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Nos Services Professionnels
            </h2>
            <p className="text-xl text-muted-foreground">
              Solutions complètes pour tous vos besoins IT
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <Card key={idx} className="hover-elevate">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                      <p className="text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Forfaits Entreprise Personnalisés
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Nous créons des solutions sur mesure adaptées aux besoins spécifiques de votre entreprise.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Consultation Gratuite</h3>
                    <p className="text-muted-foreground">Analyse de vos besoins et recommandations</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Devis Personnalisé</h3>
                    <p className="text-muted-foreground">Proposition adaptée à votre budget</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Installation Professionnelle</h3>
                    <p className="text-muted-foreground">Mise en place par nos techniciens experts</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Support Continu</h3>
                    <p className="text-muted-foreground">Assistance technique 24/7</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-background p-8 rounded-lg border border-border">
              <h3 className="text-2xl font-bold mb-6">Demander un Devis</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nom de l'Entreprise</label>
                  <input
                    type="text"
                    className="w-full p-3 rounded-lg border border-border bg-background"
                    placeholder="Votre entreprise"
                    data-testid="input-company-name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Nom du Contact</label>
                  <input
                    type="text"
                    className="w-full p-3 rounded-lg border border-border bg-background"
                    placeholder="Votre nom"
                    data-testid="input-contact-name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full p-3 rounded-lg border border-border bg-background"
                    placeholder="email@exemple.com"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Téléphone</label>
                  <input
                    type="tel"
                    className="w-full p-3 rounded-lg border border-border bg-background"
                    placeholder="+509 XXXX-XXXX"
                    data-testid="input-phone"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Services d'Intérêt</label>
                  <select
                    className="w-full p-3 rounded-lg border border-border bg-background"
                    data-testid="select-service-interest"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="ip">IP Fixes</option>
                    <option value="cameras">Caméras de Surveillance</option>
                    <option value="vpn">Réseaux Privés (VPN)</option>
                    <option value="it">Gestion IT</option>
                    <option value="multiple">Plusieurs Services</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    className="w-full p-3 rounded-lg border border-border bg-background resize-none"
                    rows={4}
                    placeholder="Décrivez vos besoins..."
                    data-testid="textarea-message"
                  />
                </div>
                <Button className="w-full" size="lg" data-testid="button-submit-quote">
                  Envoyer la Demande
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4 text-center">
                Nous vous répondrons sous 24 heures
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Prêt à Transformer Votre Entreprise?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Contactez-nous pour discuter de vos besoins et obtenir un devis personnalisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" data-testid="button-contact-us">
                <Headphones className="w-4 h-4 mr-2" />
                Contactez-nous
              </Button>
            </Link>
            <Link href="tel:+50929492929">
              <Button size="lg" variant="outline" data-testid="button-call-business">
                Appelez: 2949-2929
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
