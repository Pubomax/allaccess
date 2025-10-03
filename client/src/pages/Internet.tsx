import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PricingCard from "@/components/PricingCard";
import CoverageChecker from "@/components/CoverageChecker";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Shield, Tv, Wifi, Award, BadgePercent, Check } from "lucide-react";
import fiberImage from '@assets/generated_images/Fiber_optic_cables_glowing_10bfe084.png';
import routerImage from '@assets/generated_images/Modern_wireless_router_product_0e1d4d5c.png';
import hotspotImage from '@assets/generated_images/Mobile_hotspot_device_0cf9dd43.png';

export default function Internet() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <Hero
        title="Switch to Access Haiti"
        subtitle="Fiber starting at $50/month for 100Mbps. All Internet plans include Telehaiti. Secure your fiber connection for as little as $10/month with FiberGuard."
        primaryCta={{
          label: "Get Fiber",
          href: "#plans"
        }}
        secondaryCta={{
          label: "Check Coverage",
          href: "#coverage"
        }}
        imageSrc={fiberImage}
        imageAlt="Access Haiti fiber optic cables"
      />

      <section id="plans" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Fiber Optic
            </h2>
            <p className="text-xl text-muted-foreground">
              +Telehaiti included for free.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PricingCard
              name="Pro"
              price="70"
              subtitle="150Mbps"
              features={[
                "Control your home entertainment with ease. Connect multiple devices and stream like a pro.",
                "TCA not included",
                "Unlimited data",
                "Free installation with 3 months advance",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your registered credit card"
              ]}
              ctaLabel="Talk to an agent"
              ctaHref="https://wa.me/50939126000"
              data-testid="card-plan-pro"
            />
            <PricingCard
              name="Advance"
              price="120"
              subtitle="250Mbps"
              badge="Recommended"
              highlighted
              features={[
                "Connected home? No problem. We've got you covered. The best all-in-one Internet connection on the market.",
                "TCA not included",
                "Unlimited data",
                "Free installation with 3 months advance",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your registered credit card"
              ]}
              ctaLabel="Talk to an agent"
              ctaHref="https://wa.me/50939126000"
              data-testid="card-plan-advance"
            />
            <PricingCard
              name="Biz"
              price="200"
              subtitle="400Mbps"
              features={[
                "At home or in the office, enjoy blazing speed. Best connection for home businesses.",
                "TCA not included",
                "Unlimited data",
                "Free installation with 3 months advance",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your registered credit card"
              ]}
              ctaLabel="Talk to an agent"
              ctaHref="https://wa.me/50939126000"
              data-testid="card-plan-biz"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Pro - Plan Features</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Up to 50Mbps upload with unlimited data</li>
                  <li>• 2-year price guarantee</li>
                  <li>• Telehaiti Go plan included</li>
                  <li>• Free installation with 3 months advance</li>
                  <li>• Pay 6 months and get 1 month free, pay 12 months and get 2 months free</li>
                  <li>• Save up to 10% with your registered credit card</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Best for</h4>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Smooth 4K video streaming</li>
                  <li>• Fast online gaming</li>
                  <li>• Large file downloads and uploads</li>
                  <li>• Multi-device connectivity: Connect and use multiple devices simultaneously with ease</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Included with</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Free Telehaiti Everywhere</li>
                  <li>• 50% off 3rd service</li>
                  <li>• *Free installation</li>
                  <li>• VIP Support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Advance - Plan Features</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Up to 75Mbps upload with unlimited data</li>
                  <li>• 2-year price guarantee</li>
                  <li>• Telehaiti Flex plan included</li>
                  <li>• Free installation with 3 months advance</li>
                  <li>• Pay 6 months and get 1 month free, pay 12 months and get 2 months free</li>
                  <li>• Save up to 10% with your registered credit card</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Best for</h4>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Video conferencing and remote work</li>
                  <li>• Uninterrupted video conferencing</li>
                  <li>• Fast large file transfers</li>
                  <li>• Reliable home automation and IoT devices: Connect and manage your smart home devices, security systems, and IoT gadgets</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Included with</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Free Telehaiti Everywhere</li>
                  <li>• 50% off 3rd service</li>
                  <li>• *Free installation</li>
                  <li>• VIP Support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Biz - Plan Features</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Up to 100Mbps upload with unlimited data</li>
                  <li>• 2-year price guarantee</li>
                  <li>• Telehaiti Best plan included</li>
                  <li>• Free installation with 3 months advance</li>
                  <li>• Pay 6 months and get 1 month free, pay 12 months and get 2 months free</li>
                  <li>• Save up to 10% with your registered credit card</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Best for</h4>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Ultra-HD 4K/8K streaming</li>
                  <li>• Remote work and video conferencing</li>
                  <li>• Web server hosting</li>
                  <li>• Real-time data analysis: Process and analyze large amounts of data in real-time, enabling faster and more informed decision-making</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Included with</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Free Telehaiti Everywhere</li>
                  <li>• 50% off 3rd service</li>
                  <li>• *Free installation</li>
                  <li>• VIP Support</li>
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
              Fiber Equipment
            </h2>
            <p className="text-xl text-muted-foreground">
              Select the perfect Fiber device for your needs<br />
              Choose optimal Wi-Fi coverage tailored to your home and office needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={routerImage}
                  alt="Fiber Box"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">Fiber Box</h3>
                <p className="text-muted-foreground mb-6">
                  A high-quality gateway designed for FTTH solutions, offering advanced technology for reliable broadband network connection.
                </p>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-fiberbox"
                >
                  More info →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={routerImage}
                  alt="FiberBox Pro"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">FiberBox Pro</h3>
                <p className="text-muted-foreground mb-6">
                  Brand new and ready to use, this unopened and undamaged item is delivered in its original packaging.
                </p>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-fiberbox-pro"
                >
                  More info →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={routerImage}
                  alt="FiberBox Pro Max"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">FiberBox Pro Max</h3>
                <p className="text-muted-foreground mb-6">
                  A compliant optical network terminal designed for advanced home and professional environments requiring premium support.
                </p>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-fiberbox-pro-max"
                >
                  More info →
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Internet + mobility
            </h2>
            <p className="text-xl text-muted-foreground">
              starting at $39/month. All LTE plans include Telehaiti Everywhere™
            </p>
          </div>

          <div className="bg-background rounded-lg p-8 mb-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Fast Internet, mobility and more.</h3>
            <p className="text-xl text-muted-foreground">
              Plus, save up to 20% by bundling with the best TV service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-3xl font-bold mb-2">Basic</h3>
                  <div className="text-4xl font-bold text-primary mb-2">$39.99</div>
                  <p className="text-sm text-muted-foreground">Per month</p>
                </div>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• 10 Mbps Download</li>
                  <li>• 1 Mbps Upload</li>
                  <li>• Taxes and equipment not included</li>
                  <li>• Available with Hotspot, Indoor or Outdoor system</li>
                </ul>
                <h4 className="font-bold mb-3">Equipment Features</h4>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Up to 20 devices connected simultaneously</li>
                  <li>• 6 hours battery life after full charge</li>
                  <li>• 3-month warranty</li>
                </ul>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2"
                  data-testid="button-lte-basic"
                >
                  Talk to an agent
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-3xl font-bold mb-2">Regular</h3>
                  <div className="text-4xl font-bold text-primary mb-2">$59.99</div>
                  <p className="text-sm text-muted-foreground">Per month</p>
                </div>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• 15 Mbps Download</li>
                  <li>• 1 Mbps Upload</li>
                  <li>• Taxes and equipment not included</li>
                  <li>• Available with Hotspot, Indoor or Outdoor system</li>
                </ul>
                <h4 className="font-bold mb-3">Equipment Features</h4>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Up to 20 devices connected simultaneously</li>
                  <li>• 6 hours battery life after full charge</li>
                  <li>• 3-month warranty</li>
                </ul>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2"
                  data-testid="button-lte-regular"
                >
                  Talk to an agent
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-3xl font-bold mb-2">Premium</h3>
                  <div className="text-4xl font-bold text-primary mb-2">$89.99</div>
                  <p className="text-sm text-muted-foreground">Per month</p>
                </div>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• 20 Mbps Download</li>
                  <li>• 1.5 Mbps Upload</li>
                  <li>• Taxes and equipment not included</li>
                  <li>• Available with Hotspot, Indoor or Outdoor system</li>
                </ul>
                <h4 className="font-bold mb-3">Equipment Features</h4>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Up to 20 devices connected simultaneously</li>
                  <li>• 6 hours battery life after full charge</li>
                  <li>• 3-month warranty</li>
                </ul>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2"
                  data-testid="button-lte-premium"
                >
                  Talk to an agent
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              4GLTE Equipment
            </h2>
            <p className="text-xl text-muted-foreground">
              Choose the 4GLTE device you need.<br />
              Choose your 4G LTE device, boost your connection and discover the difference today!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={hotspotImage}
                  alt="Hotspot"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">Hotspot</h3>
                <p className="text-muted-foreground mb-4">
                  Use this Hotspot to stay connected on the go.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Stay connected wherever you go, from your car to any public space. Enjoy blazing speeds and share connectivity with up to 8 friends.
                </p>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-hotspot"
                >
                  More info →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={hotspotImage}
                  alt="Indoor LTE"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">Indoor LTE</h3>
                <p className="text-muted-foreground mb-4">
                  Indoor LTE with integrated battery and Wifi.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  This all-in-one solution offers an integrated backup battery and Wi-Fi connectivity, ensuring uninterrupted service and exceptional indoor coverage.
                </p>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-indoor-lte"
                >
                  More info →
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-8 text-center">
                <img
                  src={hotspotImage}
                  alt="Outdoor LTE"
                  className="w-48 h-48 object-contain mx-auto mb-6"
                />
                <h3 className="text-2xl font-bold mb-4">Outdoor LTE</h3>
                <p className="text-muted-foreground mb-4">
                  Outdoor LTE for more advanced solutions.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Designed for advanced needs, this device extends flexible Wi-Fi and VoIP/VoLTE coverage, perfect for complete outdoor CPE installations.
                </p>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center text-primary hover:underline"
                  data-testid="link-outdoor-lte"
                >
                  More info →
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="hover-elevate">
              <CardContent className="p-12 text-center">
                <h2 className="text-4xl font-bold mb-6">
                  Bring your own equipment<br />
                  and enjoy additional savings.
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Do you have old equipment from us or another provider?<br />
                  No problem, we've got you covered.
                </p>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                  data-testid="button-bring-equipment"
                >
                  Talk to an expert
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-12 text-center">
                <h2 className="text-4xl font-bold mb-6">
                  More coverage with our<br />
                  AirFiber solutions.
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Enjoy high-speed Internet nationwide.
                </p>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                  data-testid="button-airfiber"
                >
                  Talk to an expert
                </a>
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
              High-speed wireless Internet solutions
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
                "Connected home? No problem. We've got you covered. The best all-in-one Internet connection on the market.",
                "TCA not included",
                "Unlimited data",
                "Free installation with 3 months advance payment",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your registered credit card"
              ]}
              ctaLabel="Talk to an agent"
              ctaHref="https://wa.me/50939126000"
              data-testid="card-plan-airfiber-basic"
            />
            <PricingCard
              name="Access"
              price="75.90"
              subtitle="50Mbps"
              features={[
                "Connected home? No problem. We've got you covered. The best all-in-one Internet connection on the market.",
                "TCA not included",
                "Unlimited data",
                "Free installation with 3 months advance payment",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your registered credit card"
              ]}
              ctaLabel="Talk to an agent"
              ctaHref="https://wa.me/50939126000"
              data-testid="card-plan-airfiber-access"
            />
            <PricingCard
              name="Streaming Plus"
              price="163.90"
              subtitle="125Mbps"
              features={[
                "Control your home entertainment with ease. Connect multiple devices and stream like a pro.",
                "TCA not included",
                "Unlimited data",
                "Free installation with 3 months advance payment",
                "Pay 6 months and get 1 month free, pay 12 months and get 2 months free",
                "Save up to 10% with your registered credit card"
              ]}
              ctaLabel="Talk to an agent"
              ctaHref="https://wa.me/50939126000"
              data-testid="card-plan-airfiber-streaming"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Not ready to commit?
            </h2>
            <p className="text-2xl text-muted-foreground mb-8">
              Go prepaid with Alèz.
            </p>
            <p className="text-xl text-muted-foreground mb-12">
              Use selfcare to top up your account.
            </p>
            <a
              href="/topup"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
              data-testid="link-topup"
            >
              Top Up
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="hover-elevate">
              <CardContent className="p-10">
                <h3 className="text-3xl font-bold mb-6">Daily Plans</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  Enjoy unlimited access on Haiti's best 4G LTE network with no data limits. Stay connected all the time.
                </p>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Unlimited daily Internet access</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>No data limits or speed throttling</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Nationwide 4G LTE speeds</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Perfect for short-term needs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>No contract required</span>
                  </li>
                </ul>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2 w-full"
                  data-testid="button-daily-plans"
                >
                  Learn more
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-10">
                <h3 className="text-3xl font-bold mb-6">Forfaits volume</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  Payez pour ce dont vous avez vraiment besoin avec notre forfait volume. Profitez d'une vitesse fulgurante toute la journée.
                </p>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Choisissez votre volume de données</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Payez uniquement pour ce que vous utilisez</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Vitesses 4G LTE fulgurantes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Options d'utilisation flexibles</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Rechargez à tout moment</span>
                  </li>
                </ul>
                <a
                  href="https://wa.me/50939126000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2 w-full"
                  data-testid="button-volume-plans"
                >
                  En savoir plus
                </a>
              </CardContent>
            </Card>
          </div>

          <div className="bg-background rounded-lg p-12 text-center">
            <h3 className="text-3xl font-bold mb-6">Appareils et services.</h3>
            <p className="text-xl text-muted-foreground mb-8">
              Profitez au maximum de votre expérience Access Haiti avec les dernières technologies et services.
            </p>
            <a
              href="https://wa.me/50939126000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
              data-testid="button-speak-expert"
            >
              Parler à un expert
            </a>
          </div>
        </div>
      </section>

      <section id="coverage" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <CoverageChecker />
        </div>
      </section>

      <Footer />
    </div>
  );
}
