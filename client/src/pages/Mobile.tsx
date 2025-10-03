import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PricingCard from "@/components/PricingCard";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Signal, Battery, Users, MapPin, Volume2, Calendar, CreditCard, Tv } from "lucide-react";
import { Link } from "wouter";
import mobileImage from '@assets/generated_images/Smartphone_with_Haiti_landscape_d85a1e88.png';
import coverageMap from '@assets/generated_images/Haiti_coverage_map_visualization_0ac8ad4d.png';
import hotspotImage from '@assets/generated_images/Mobile_hotspot_device_0cf9dd43.png';

export default function Mobile() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        title="More Mobility, more freedom."
        subtitle="Explore, Stream, and stay Connected — anytime, anywhere with AccessHaiti 4GLTE and Telehaiti Everywhere™."
        primaryCta={{
          label: "Sign Up Now",
          href: "https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20les%20services%204G%20LTE%20Mobile%20d'Access%20Haiti."
        }}
        secondaryCta={{
          label: "Watch TV on the Move",
          href: "/tv"
        }}
        imageSrc={mobileImage}
        imageAlt="Mobile 4G LTE Access Haiti"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <Signal className="w-6 h-6 text-chart-2" />
                </div>
                <h3 className="font-bold text-lg mb-2">4G LTE</h3>
                <p className="text-sm text-muted-foreground">Upload up to 75 Mbps</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-3/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-chart-3" />
                </div>
                <h3 className="font-bold text-lg mb-2">8 Devices</h3>
                <p className="text-sm text-muted-foreground">Connect simultaneously</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Battery className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Backup Battery</h3>
                <p className="text-sm text-muted-foreground">Built into hotspot</p>
              </CardContent>
            </Card>
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-chart-2" />
                </div>
                <h3 className="font-bold text-lg mb-2">Nationwide</h3>
                <p className="text-sm text-muted-foreground">Coverage all across Haiti</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="plans" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Mobile - Fast - Efficient
            </h2>
            <p className="text-xl text-muted-foreground">
              Best crafted mobile plans for all your needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard
              name="Basic Plus"
              price="39.99"
              features={[
                "Up to 10 Mbps download",
                "Up to 2 Mbps upload",
                "Comes with a Telehaiti plan included",
                "Available in with Hotspot, indoor, and outdoor devices depending on your location",
                "Pay 6 months in advance and get 1 month free",
                "Pay 12 months and get 2 month free"
              ]}
              ctaLabel="Sign Up Now"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%204G%20LTE%20Basic%20Plus%20%C3%A0%2039.99%24%20d'Access%20Haiti."
            />
            <PricingCard
              name="Regular"
              price="59.99"
              badge="Populaire"
              highlighted
              features={[
                "Up to 15 Mbps download",
                "Up to 3 Mbps upload",
                "Comes with a Telehaiti plan included",
                "Available in with Hotspot, indoor, and outdoor devices depending on your location",
                "Pay 6 months in advance and get 1 month free",
                "Pay 12 months and get 2 month free"
              ]}
              ctaLabel="Sign Up Now"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%204G%20LTE%20Regular%20%C3%A0%2059.99%24%20d'Access%20Haiti."
            />
            <PricingCard
              name="Premium"
              price="89.99"
              features={[
                "Up to 20 Mbps download",
                "Up to 4 Mbps upload",
                "Comes with a Telehaiti plan included",
                "Available in with Hotspot, indoor, and outdoor devices depending on your location",
                "Pay 6 months in advance and get 1 month free",
                "Pay 12 months and get 2 month free"
              ]}
              ctaLabel="Sign Up Now"
              ctaHref="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%204G%20LTE%20Premium%20%C3%A0%2089.99%24%20d'Access%20Haiti."
            />
          </div>
        </div>
      </section>

      {/* Additional Options Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our plans
            </h2>
            <p className="text-xl text-muted-foreground">
              Best crafted mobile plans for all your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-elevate" data-testid="card-option-alez-volume">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Volume2 className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Alèz volume</CardTitle>
                <CardDescription className="mt-2">
                  Dictate your own internet usage on your terms.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild data-testid="button-alez-volume">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20service%20Al%C3%A8z%20volume%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Learn more &gt;</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-option-alez-daily">
              <CardHeader>
                <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-chart-2" />
                </div>
                <CardTitle className="text-xl">Alèz daily</CardTitle>
                <CardDescription className="mt-2">
                  Get unlimited internet with no contract and no monthly bills.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild data-testid="button-alez-daily">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20service%20Al%C3%A8z%20daily%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Learn more &gt;</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-option-lte-postpaid">
              <CardHeader>
                <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center mb-4">
                  <CreditCard className="w-6 h-6 text-chart-3" />
                </div>
                <CardTitle className="text-xl">LTE Postpaid</CardTitle>
                <CardDescription className="mt-2">
                  Take advantage of our postpaid plan. Browse first and pay after.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild data-testid="button-lte-postpaid">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20plan%20LTE%20Postpaid%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Learn more &gt;</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-elevate" data-testid="card-option-tv-everywhere">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Tv className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">TV Everywhere™</CardTitle>
                <CardDescription className="mt-2">
                  The best shows, movies, and sports is available now on your favorite devices.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full" asChild data-testid="button-tv-everywhere">
                  <a href="https://wa.me/50939126000?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20le%20service%20TV%20Everywhere%E2%84%A2%20d'Access%20Haiti." target="_blank" rel="noopener noreferrer">Learn more &gt;</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="coverage" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Nationwide 4G LTE Coverage
            </h2>
            <p className="text-xl text-muted-foreground">
              Network available throughout Haiti
            </p>
          </div>
          
          <div className="rounded-lg overflow-hidden">
            <img
              src={coverageMap}
              alt="Carte de couverture 4G LTE Haiti"
              className="w-full h-auto"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Included Equipment</h3>
                <div className="flex gap-6">
                  <img
                    src={hotspotImage}
                    alt="Hotspot 4G LTE"
                    className="w-32 h-32 object-contain"
                  />
                  <div className="flex-1">
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Portable 4G LTE hotspot</li>
                      <li>• Long-lasting battery</li>
                      <li>• Charger included</li>
                      <li>• User manual</li>
                      <li>• Technical support</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">CPE Options</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p><strong>Indoor CPE:</strong> For home use with optimized antenna</p>
                  <p><strong>Outdoor CPE:</strong> Outdoor installation for maximum signal</p>
                  <p><strong>Air Fiber:</strong> Backup solution with 3-month free trial</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
