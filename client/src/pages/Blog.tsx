import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Calendar, ArrowRight, Wifi, Tv, Smartphone, Shield } from "lucide-react";

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "Comment optimiser votre connexion Internet Fiber?",
      excerpt: "Découvrez nos conseils pratiques pour tirer le meilleur parti de votre connexion fiber Internet et profiter d'une expérience en ligne optimale.",
      category: "Internet",
      icon: Wifi,
      date: "15 Septembre 2024",
      readTime: "5 min"
    },
    {
      id: 2,
      title: "TeleHaiti: Les nouvelles chaînes disponibles ce mois",
      excerpt: "Nous sommes ravis d'annoncer l'ajout de nouvelles chaînes premium et internationales à notre offre TeleHaiti pour tous nos abonnés.",
      category: "Télévision",
      icon: Tv,
      date: "10 Septembre 2024",
      readTime: "3 min"
    },
    {
      id: 3,
      title: "4G LTE: La couverture étendue dans le Sud",
      excerpt: "Access Haiti continue son expansion avec une meilleure couverture 4G LTE dans les départements du Sud pour une connectivité mobile améliorée.",
      category: "Mobilité",
      icon: Smartphone,
      date: "5 Septembre 2024",
      readTime: "4 min"
    },
    {
      id: 4,
      title: "Sécurisez votre réseau WiFi: Guide complet",
      excerpt: "Apprenez à protéger votre réseau WiFi domestique avec nos recommandations de sécurité et les meilleures pratiques pour votre famille.",
      category: "Solutions",
      icon: Shield,
      date: "1 Septembre 2024",
      readTime: "7 min"
    },
    {
      id: 5,
      title: "Bundles Internet + TV: Économisez jusqu'à $54/mois",
      excerpt: "Découvrez nos nouveaux forfaits Bundle qui combinent Internet Fiber et Télévision pour des économies significatives sur vos services.",
      category: "Promotions",
      icon: Wifi,
      date: "28 Août 2024",
      readTime: "4 min"
    },
    {
      id: 6,
      title: "Mesh WiFi Premium: Une couverture sans faille",
      excerpt: "Le système Mesh WiFi Premium d'Access Haiti vous permet de profiter d'une couverture WiFi homogène dans toute votre maison, jusqu'à 500m².",
      category: "Solutions",
      icon: Wifi,
      date: "20 Août 2024",
      readTime: "6 min"
    }
  ];

  const categories = ["Tous", "Internet", "Télévision", "Mobilité", "Solutions", "Promotions"];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-background py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-black text-foreground mb-4">
                Blog Access Haiti
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Actualités, conseils et guides sur nos services de télécommunications en Haïti.
              </p>
            </div>
          </div>
        </section>

        {/* Categories Filter */}
        <section className="py-8 border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={cat === "Tous" ? "default" : "outline"}
                  size="sm"
                  data-testid={`button-category-${cat.toLowerCase()}`}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-card border border-border rounded-lg overflow-hidden hover-elevate transition-all"
                  data-testid={`article-blog-${post.id}`}
                >
                  {/* Article Header with Icon */}
                  <div className="bg-primary/5 p-8 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <post.icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>

                  {/* Article Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded-md font-semibold">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="group px-0"
                      data-testid={`button-read-more-${post.id}`}
                    >
                      Lire l'article
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" data-testid="button-load-more">
                Charger plus d'articles
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 bg-card">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-black text-foreground mb-4">
              Restez informé avec notre newsletter
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Recevez les dernières actualités, promotions et conseils d'Access Haiti directement dans votre boîte mail.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-2 border border-border rounded-md bg-background text-foreground"
                data-testid="input-newsletter-email"
              />
              <Button variant="default" data-testid="button-subscribe">
                S'abonner
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
