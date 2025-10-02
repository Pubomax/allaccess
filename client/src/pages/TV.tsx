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
        title="Entertainment that travels with you"
        subtitle="Wherever you are, the best in entertainment follows. Immerse yourself in the world of top-rated local and international TV shows, movies, and live sports—streaming directly to your preferred devices. With our service, your next adventure is a play button away."
        primaryCta={{
          label: "Register Now",
          href: "#plans"
        }}
        imageSrc={tvImage}
        imageAlt="TeleHaiti TV Service"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Prepaid Plans made for you
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              With the latest technology, experience the most flexible and accessible entertainment service.<br />
              The best local and international TV shows, movies, and sports available now on your favorite devices.
            </p>
          </div>

          <div className="bg-background rounded-lg p-8 mb-12 text-center">
            <h3 className="text-3xl font-bold mb-4">The best prepaid for television.</h3>
            <p className="text-xl text-muted-foreground">
              Experience television like never before in Haiti. Stunning picture quality is now paired with payment flexibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <PricingCard
              name="Relax"
              price="1000"
              currency="HTG "
              period=""
              features={[
                "Enjoy over 52 channels for 30 days, including TV and Radio",
                "TV + Radios",
                "Taxes not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
              data-testid="card-prepaid-relax"
            />
            <PricingCard
              name="Relax Pro"
              price="2700"
              currency="HTG "
              period=""
              badge="Popular"
              highlighted
              features={[
                "Enjoy over 99 channels for 30 days, including TV and Radio",
                "TV + Radios",
                "Taxes not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
              data-testid="card-prepaid-relax-pro"
            />
            <PricingCard
              name="Relax Max"
              price="4000"
              currency="HTG "
              period=""
              features={[
                "Enjoy over 124 channels for 30 days, including TV and Radio",
                "TV + Radios",
                "Taxes not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
              data-testid="card-prepaid-relax-max"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Stream, watch, and never miss again
            </h2>
            <p className="text-xl text-muted-foreground">
              Four technologies, one seamless entertainment experience everywhere
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Tv className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">Television wherever you are</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Enjoy your favorite game and show wherever you are. Available on all devices like smart tv, FireTV, and Set-Top boxes. Get started in two easy steps: download and register.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-chart-2/10 rounded-lg">
                    <Radio className="w-8 h-8 text-chart-2" />
                  </div>
                  <h3 className="text-2xl font-bold">60+ years of experience from Telehaiti</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  As the first broadcasting company in the Caribbean, Telehaiti's commitment to constant improvement is at the core of our mission to deliver superior quality services daily. Experience wireless TV at its finest.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-chart-3/10 rounded-lg">
                    <MonitorPlay className="w-8 h-8 text-chart-3" />
                  </div>
                  <h3 className="text-2xl font-bold">Unlock a world of content with IPTV</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Experience the finest image quality in the industry. Our IPTV service delivers stunning visuals to elevate your home entertainment.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-chart-4/10 rounded-lg">
                    <Wifi className="w-8 h-8 text-chart-4" />
                  </div>
                  <h3 className="text-2xl font-bold">Two in one</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Seamlessly transition from traditional wireless television to cutting-edge IPTV. Our Hybrid Box merges both technologies into one streamlined experience.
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
                  <h2 className="text-4xl font-bold mb-4">Introducing the WiFoot package</h2>
                  <p className="text-2xl text-muted-foreground mb-6">
                    The most complete sports package for hardcore football fans
                  </p>
                  <div className="space-y-4 mb-8">
                    <p className="text-lg"><strong>14 Sports channels</strong></p>
                    <p className="text-muted-foreground">
                      All the major European, North, and South American leagues everywhere you go and on all your favorite devices.
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-primary">500 HTG</span>
                  </div>
                  <p className="text-muted-foreground mb-2">For 30 days + taxes & equipment</p>
                  <p className="text-sm text-muted-foreground mb-6">*Fiber or Air Fiber required</p>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                    data-testid="button-wifoot"
                  >
                    See plan details →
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
              with 14 HD included
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            <PricingCard
              name="Alpha"
              subtitle="For Starters"
              price="300"
              currency="HTG "
              period="/month"
              features={[
                "24 Channels",
                "TCA not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
              data-testid="card-wireless-alpha"
            />
            <PricingCard
              name="Leger"
              subtitle="For Family"
              price="500"
              currency="HTG "
              period="/month"
              features={[
                "61 Channels",
                "TCA not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
              data-testid="card-wireless-leger"
            />
            <PricingCard
              name="Super"
              subtitle="Made for you"
              price="1200"
              currency="HTG "
              period="/month"
              badge="Popular"
              highlighted
              features={[
                "94 Channels",
                "TCA not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
              data-testid="card-wireless-super"
            />
            <PricingCard
              name="Ultra"
              subtitle="More request"
              price="2200"
              currency="HTG "
              period="/month"
              features={[
                "106 Channels",
                "TCA not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
              data-testid="card-wireless-ultra"
            />
            <PricingCard
              name="Best"
              subtitle="Made for you"
              price="2800"
              currency="HTG "
              period="/month"
              features={[
                "126 Channels",
                "TCA not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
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
                    The best of Telehaiti with the Full plan
                  </h2>
                  <p className="text-xl text-muted-foreground mb-6">
                    Plan Include Premium, Disney, and Discovery Packages
                  </p>
                  <div className="mb-8">
                    <p className="text-3xl font-bold mb-2">138 channels</p>
                    <p className="text-muted-foreground">
                      Never miss a game, a show or a movie you like. Go with our Plan Full right now at a great price.
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-primary">HTG 3500</span>
                  </div>
                  <p className="text-muted-foreground mb-2">Per month + taxes & equipment</p>
                  <p className="text-sm text-muted-foreground mb-6">*Specific Fiber or Air Fiber plan required</p>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                    data-testid="button-full-plan"
                  >
                    Register now →
                  </a>
                </div>
                <div className="bg-background rounded-lg p-8">
                  <h3 className="text-2xl font-bold mb-6">Plan Includes:</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Star className="w-6 h-6 text-primary shrink-0" />
                      <span className="text-muted-foreground">Premium channels (HBO, Cinemax)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Baby className="w-6 h-6 text-chart-2 shrink-0" />
                      <span className="text-muted-foreground">Disney package</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="w-6 h-6 text-chart-3 shrink-0" />
                      <span className="text-muted-foreground">Discovery channels</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Play className="w-6 h-6 text-chart-4 shrink-0" />
                      <span className="text-muted-foreground">All local and international channels</span>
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
              Internet + TV Bundle
            </h2>
            <p className="text-xl text-muted-foreground">
              with the best Fiber network
            </p>
          </div>

          <div className="bg-card rounded-lg p-8 mb-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Get more, pay less</h3>
            <p className="text-xl text-muted-foreground">
              Save up to $30 a month with our Fiber TV solutions on the best Fiber Network in Haïti.<br />
              TeleHaiti is the best and most advanced home entertainment you will ever see
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingCard
              name="Go"
              price="9.99"
              features={[
                "Per month with",
                "94 Channels",
                "Taxes not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
              data-testid="card-bundle-go"
            />
            <PricingCard
              name="Flex"
              price="19.99"
              badge="Popular"
              highlighted
              features={[
                "Per month with",
                "126 Channels",
                "Taxes not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
              data-testid="card-bundle-flex"
            />
            <PricingCard
              name="Premier"
              price="29.99"
              features={[
                "Per month with",
                "138 Channels",
                "Taxes not included"
              ]}
              ctaLabel="Register now"
              ctaHref="/contact"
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
                  Watch more with the Full+ package
                </h2>
                <p className="text-xl text-muted-foreground mb-6">
                  Plan Include all local and international channels from over the world
                </p>
                <div className="mb-8">
                  <p className="text-5xl font-bold mb-2">174 channels</p>
                  <p className="text-lg text-muted-foreground">
                    Only available with our IPTV service, enjoy more than 170 channels with 70+ HD contents
                  </p>
                </div>
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-6xl font-bold text-primary">$39.99</span>
                </div>
                <p className="text-muted-foreground mb-2">Per month + taxes & equipment</p>
                <p className="text-sm text-muted-foreground mb-8">*Specific Fiber or Air Fiber plan required</p>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-12 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                  data-testid="button-full-plus"
                >
                  Register now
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
              Internationals Plans
            </h2>
            <p className="text-xl text-muted-foreground">
              Haïti with you everywhere
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Best Haitian and French content</h3>
                <p className="text-muted-foreground">
                  Exclusive Haitian and French channels with additional unique features you won't find anywhere else.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Never miss anything from Haïti</h3>
                <p className="text-muted-foreground">
                  Introducing Timeshift and Recording. Watch any past show or set recordings with just a single click.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Enjoy Together, Simultaneously</h3>
                <p className="text-muted-foreground">
                  Let your friends and family members enjoy the best television from Haiti anywhere in the world, on all devices.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <a
              href="/contact"
              className="inline-flex items-center text-primary hover:underline text-lg font-semibold"
              data-testid="link-international-details"
            >
              More details →
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Packages made for you
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Sports Package</h3>
                <p className="text-muted-foreground mb-6">
                  Maximize your Sports Package experience. We cover all sports and every major championship around the globe.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center text-primary hover:underline font-semibold"
                  data-testid="link-sports-package"
                >
                  See channels →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-lg bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <Baby className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="text-xl font-bold mb-3">Kids Package</h3>
                <p className="text-muted-foreground mb-6">
                  From French to English content, ensure your kids' safety with us. We also offer parental controls on selected devices.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center text-chart-2 hover:underline font-semibold"
                  data-testid="link-kids-package"
                >
                  See channels →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-lg bg-chart-3/10 flex items-center justify-center mx-auto mb-4">
                  <Film className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="text-xl font-bold mb-3">Movie Package</h3>
                <p className="text-muted-foreground mb-6">
                  Telehaiti redefines home entertainment. Enjoy the best movie titles right from your living room.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center text-chart-3 hover:underline font-semibold"
                  data-testid="link-movie-package"
                >
                  See channels →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-lg bg-chart-4/10 flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-chart-4" />
                </div>
                <h3 className="text-xl font-bold mb-3">Premium Movies</h3>
                <p className="text-muted-foreground mb-6">
                  Premium content from HBO and Cinemax. Telehaiti delivers the best shows at the best prices.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center text-chart-4 hover:underline font-semibold"
                  data-testid="link-premium-package"
                >
                  See channels →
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
