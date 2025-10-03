import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import PricingCard from "@/components/PricingCard";
import FeatureSection from "@/components/FeatureSection";
import DealCard from "@/components/DealCard";
import Footer from "@/components/Footer";
import { Wifi, Smartphone, Tv, Building2, Zap, Shield, Clock, Headphones, WifiIcon, TrendingUp } from "lucide-react";
import heroImage from '@assets/generated_images/Haitian_family_using_devices_fd6f8be7.png';
import fiberImage from '@assets/generated_images/Fiber_optic_cables_glowing_10bfe084.png';
import mobileImage from '@assets/generated_images/Smartphone_with_Haiti_landscape_d85a1e88.png';
import tvImage from '@assets/generated_images/Living_room_with_TV_f2ec6dfb.png';
import businessImage from '@assets/generated_images/Haiti_business_office_technology_0f0c8af8.png';
import routerImage from '@assets/generated_images/Modern_wireless_router_product_0e1d4d5c.png';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        badge="Limited Offer"
        title="The Fastest Internet in Haiti"
        subtitle="Up to 1 Gbps with TV Télehaiti included. Free installation with 3 months payment in advance."
        primaryCta={{
          label: "View Plans",
          href: "/internet"
        }}
        secondaryCta={{
          label: "Check Coverage",
          href: "/couverture"
        }}
        imageSrc={heroImage}
        imageAlt="Haitian family using Access Haiti internet"
      />

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Complete solutions for all your connectivity needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              title="Fiber Internet"
              description="Speeds up to 1 Gbps with TV included. Starting at $50/month."
              icon={Wifi}
              ctaLabel="Explore"
              ctaHref="/internet"
              imageSrc={fiberImage}
              accentColor="primary"
            />
            <ServiceCard
              title="Mobile 4G LTE"
              description="Unlimited data with nationwide coverage. $39.99/month."
              icon={Smartphone}
              ctaLabel="Explore"
              ctaHref="/mobile"
              imageSrc={mobileImage}
              accentColor="chart-2"
            />
            <ServiceCard
              title="TV Télehaiti"
              description="175+ HD channels. Stream anywhere. Starting at $5/month."
              icon={Tv}
              ctaLabel="Explore"
              ctaHref="/tv"
              imageSrc={tvImage}
              accentColor="chart-3"
            />
            <ServiceCard
              title="Business Solutions"
              description="Fixed IPs, cameras, private networks and dedicated support."
              icon={Building2}
              ctaLabel="Explore"
              ctaHref="/affaires"
              imageSrc={businessImage}
              accentColor="primary"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Popular Plans
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the perfect plan for your needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard
              name="Fiber 100 Mbps"
              price="50"
              features={[
                "100 Mbps Internet",
                "TV Télehaiti included (175+ HD channels)",
                "Free basic WiFi",
                "Unlimited data",
                "Free installation*"
              ]}
              ctaLabel="Choose this plan"
              ctaHref="/internet"
            />
            <PricingCard
              name="All-Access"
              price="69"
              badge="Most Popular"
              highlighted
              features={[
                "Fast Fiber Internet",
                "Unlimited Mobile 4G LTE",
                "175+ HD TV channels",
                "Save 50% on 3rd service",
                "VIP Support"
              ]}
              ctaLabel="Choose this plan"
              ctaHref="/forfaits"
            />
            <PricingCard
              name="Mobile 4G LTE"
              price="39.99"
              features={[
                "Unlimited 4G LTE data",
                "Up to 8 connected devices",
                "75 Mbps upload speed",
                "Built-in backup battery",
                "Nationwide coverage"
              ]}
              ctaLabel="Choose this plan"
              ctaHref="/mobile"
            />
          </div>
        </div>
      </section>

      <FeatureSection
        title="Why Choose Access Haiti?"
        subtitle="The best internet and mobile experience in Haiti"
        features={[
          {
            icon: Zap,
            title: "Ultra-Fast Speeds",
            description: "Up to 1 Gbps download speed for all your needs."
          },
          {
            icon: Shield,
            title: "Reliable Network",
            description: "Redundant infrastructure with 24/7 proactive monitoring."
          },
          {
            icon: Clock,
            title: "Quick Installation",
            description: "Free installation within 48 hours with 3 months prepayment."
          },
          {
            icon: Headphones,
            title: "VIP Support",
            description: "Dedicated support team available to help you."
          },
          {
            icon: WifiIcon,
            title: "Nationwide Coverage",
            description: "4G LTE available everywhere in Haiti with unlimited data."
          },
          {
            icon: TrendingUp,
            title: "No Contract",
            description: "No long-term commitment. Cancel anytime you want."
          }
        ]}
      />

      <section className="py-24 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Special Offers
            </h2>
            <p className="text-xl text-muted-foreground">
              Take advantage of our limited promotions
            </p>
          </div>
          
          <div className="space-y-6">
            <DealCard
              badge="Limited Offer"
              title="Free Installation"
              description="Get free installation of your fiber internet with 3 months payment in advance. Save up to $100."
              ctaLabel="Get this offer"
              ctaHref="/promotions"
              imageSrc={routerImage}
            />
            <DealCard
              badge="Save Big"
              title="Pay 6 Months, Get 1 Month Free"
              description="Save the equivalent of a full month by paying 6 months in advance. Valid on all our internet and mobile plans."
              ctaLabel="Learn more"
              ctaHref="/promotions"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
