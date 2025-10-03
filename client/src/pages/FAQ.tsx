import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function FAQ() {
  const faqCategories = [
    {
      category: "Internet",
      questions: [
        {
          q: "Comment puis-je commander un service Internet?",
          a: "Vous pouvez commander nos services Internet en contactant notre centre d'appels au 2812-6000, en visitant l'un de nos magasins, ou en remplissant le formulaire de contact sur notre site web."
        },
        {
          q: "Quels sont les délais d'installation?",
          a: "L'installation se fait généralement dans un délai de 2 à 5 jours ouvrables après la commande, selon votre zone de couverture. Profitez de notre offre d'installation gratuite avec paiement de 3 mois à l'avance."
        },
        {
          q: "Puis-je changer mon forfait Internet?",
          a: "Oui, vous pouvez upgrader ou downgrader votre forfait à tout moment. Contactez notre service client pour effectuer le changement."
        }
      ]
    },
    {
      category: "Télévision",
      questions: [
        {
          q: "Combien de chaînes sont disponibles?",
          a: "Nous offrons plusieurs forfaits TeleHaiti avec jusqu'à 174 chaînes incluant les chaînes locales, internationales, sport, films et enfants."
        },
        {
          q: "Est-ce que je peux enregistrer des émissions?",
          a: "Oui, nos décodeurs IPTV et Hybrid Box incluent les fonctionnalités Timeshift et Recording pour enregistrer vos émissions préférées."
        },
        {
          q: "Puis-je regarder la TV sur mon téléphone?",
          a: "Oui, certains de nos forfaits incluent l'accès à l'application mobile TeleHaiti pour regarder vos chaînes en déplacement."
        }
      ]
    },
    {
      category: "Paiement",
      questions: [
        {
          q: "Quels sont les modes de paiement acceptés?",
          a: "Nous acceptons les paiements en espèces dans nos magasins, par carte de crédit (avec 2% de réduction), par virement bancaire et via Moncash."
        },
        {
          q: "Y a-t-il des promotions pour paiement à l'avance?",
          a: "Oui! Profitez de 5% de réduction pour 6 mois payés à l'avance et 10% pour 12 mois. Installation gratuite avec 3 mois d'avance."
        },
        {
          q: "Comment puis-je recharger mon compte prépayé?",
          a: "Visitez notre page Top-up en ligne ou rendez-vous dans l'un de nos points de vente partenaires à travers Haïti."
        }
      ]
    },
    {
      category: "Support Technique",
      questions: [
        {
          q: "Que faire si ma connexion Internet est lente?",
          a: "Vérifiez d'abord votre routeur et les câbles. Redémarrez votre modem. Si le problème persiste, contactez notre support technique au 2812-6000."
        },
        {
          q: "Comment réinitialiser mon mot de passe WiFi?",
          a: "Contactez notre support technique qui pourra vous guider pour réinitialiser votre mot de passe WiFi en toute sécurité."
        },
        {
          q: "Quelle est la garantie sur l'équipement?",
          a: "Tous nos équipements incluent une garantie de 2 ans avec support VIP gratuit pendant toute la durée de votre abonnement."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-background py-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-black text-foreground mb-4">
                Questions Fréquentes
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Trouvez rapidement les réponses à vos questions sur nos services Internet, Télévision et plus encore.
              </p>
            </div>

            {/* Quick Contact Cards */}
            <div className="grid md:grid-cols-3 gap-4 mt-12">
              <div className="bg-card border border-border rounded-lg p-6 text-center hover-elevate">
                <Phone className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-foreground mb-2">Appelez-nous</h3>
                <p className="text-sm text-muted-foreground mb-3">Lun-Sam: 8h-18h</p>
                <a href="tel:+50928126000" className="text-primary font-semibold text-lg">
                  2812-6000
                </a>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-6 text-center hover-elevate">
                <Mail className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-foreground mb-2">Écrivez-nous</h3>
                <p className="text-sm text-muted-foreground mb-3">Réponse sous 24h</p>
                <a href="mailto:info@accesshaiti.net" className="text-primary font-semibold">
                  info@accesshaiti.net
                </a>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-6 text-center hover-elevate">
                <MessageCircle className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-bold text-foreground mb-2">Chat en ligne</h3>
                <p className="text-sm text-muted-foreground mb-3">Support instantané</p>
                <Button variant="outline" size="sm" asChild data-testid="button-contact">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20j'ai%20besoin%20d'aide%20pour%20mes%20services%20Access%20Haiti." target="_blank" rel="noopener noreferrer">Contactez-nous</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-16 bg-background">
          <div className="max-w-4xl mx-auto px-6">
            {faqCategories.map((category, idx) => (
              <div key={idx} className="mb-12">
                <h2 className="text-2xl font-black text-foreground mb-6 flex items-center gap-2">
                  <span className="w-1 h-8 bg-primary rounded-full"></span>
                  {category.category}
                </h2>
                
                <Accordion type="single" collapsible className="space-y-4">
                  {category.questions.map((item, qIdx) => (
                    <AccordionItem
                      key={qIdx}
                      value={`${idx}-${qIdx}`}
                      className="bg-card border border-border rounded-lg px-6 hover-elevate"
                      data-testid={`accordion-faq-${idx}-${qIdx}`}
                    >
                      <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </section>

        {/* Still Have Questions CTA */}
        <section className="py-16 bg-card">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-black text-foreground mb-4">
              Vous n'avez pas trouvé votre réponse?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Notre équipe de support est là pour vous aider. Contactez-nous et nous vous répondrons dans les plus brefs délais.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="default" size="lg" asChild data-testid="button-contact-faq">
                <a href="https://wa.me/50939126000?text=Bonjour%2C%20j'ai%20besoin%20d'aide%20pour%20mes%20services%20Access%20Haiti." target="_blank" rel="noopener noreferrer">Contactez le Support</a>
              </Button>
              <Button variant="outline" size="lg" asChild data-testid="button-call">
                <a href="tel:+50928126000">Appelez: 2812-6000</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
