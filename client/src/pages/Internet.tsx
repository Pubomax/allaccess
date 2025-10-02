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
        subtitle="Fiber Optic plans starting at $70/Mo for 150Mbps. AirFiber from $60/Mo. All internet plans come with Telehaiti included. Secure your fiber connection for as low as $10/Mo with our FiberGuard."
        primaryCta={{
          label: "Get fiber",
          href: "#plans"
        }}
        secondaryCta={{
          label: "Vérifier Couverture",
          href: "#coverage"
        }}
        imageSrc={fiberImage}
        imageAlt="Câbles fibre optique Access Haiti"
      />

      <section id="plans" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Fiber Optic
            </h2>
            <p className="text-xl text-muted-foreground">
              +Telehaiti on us.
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
              data-testid="card-plan-pro"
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
              data-testid="card-plan-advance"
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
                <h3 className="text-2xl font-bold mb-6">Pro - Plan features</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li>• Get up to 50Mbps upload with no data cap</li>
                  <li>• 2 year price guarantee</li>
                  <li>• Telehaiti plan Go included</li>
                  <li>• Get free installation with 3 months in advance</li>
                  <li>• Pay 6 months and get 1 month free, pay 12 months and get 2 months free</li>
                  <li>• Save up to 10% with your credit card on file</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Best usage</h4>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Smooth 4K video streaming</li>
                  <li>• Fast online gaming</li>
                  <li>• Large file downloads and uploads</li>
                  <li>• Multiple device connectivity: Effortlessly connect and use multiple devices simultaneously</li>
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
                  <li>• Get free installation with 3 months in advance</li>
                  <li>• Pay 6 months and get 1 month free, pay 12 months and get 2 months free</li>
                  <li>• Save up to 10% with your credit card on file</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Best usage</h4>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Video conferencing and remote work</li>
                  <li>• Seamless video conferencing</li>
                  <li>• Rapid large file transfers</li>
                  <li>• Reliable home automation and IoT devices: Connect and manage your smart home devices, security systems, and IoT gadgets</li>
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
                  <li>• Get free installation with 3 months in advance</li>
                  <li>• Pay 6 months and get 1 month free, pay 12 months and get 2 months free</li>
                  <li>• Save up to 10% with your credit card on file</li>
                </ul>
                <h4 className="font-bold text-lg mb-3">Best usage</h4>
                <ul className="space-y-2 text-muted-foreground mb-6">
                  <li>• Ultra-HD 4K/8K streaming</li>
                  <li>• Remote work and video conferencing</li>
                  <li>• Hosting web servers</li>
                  <li>• Real-time data analytics: Process and analyze vast amounts of data in real-time, enabling quicker and more informed decision-making</li>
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
              Fiber equipment
            </h2>
            <p className="text-xl text-muted-foreground">
              Select the Perfect Fiber Device for Your Needs<br />
              Opt for optimal Wi-Fi coverage tailored for your home and office needs.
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
                  A high-quality gateway designed for FTTH solutions, offering advanced technology for a reliable broadband network connection.
                </p>
                <a
                  href="/contact"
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
                  Brand-new and ready to use, this unopened, undamaged item comes in its original packaging.
                </p>
                <a
                  href="/contact"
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
                  A compliant optical network terminal engineered for advanced home and office environments requiring high-end support.
                </p>
                <a
                  href="/contact"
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
              starting at $39/month. All LTE plans come with Telehaiti Everywhere™
            </p>
          </div>

          <div className="bg-background rounded-lg p-8 mb-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Fast internet, mobility and more.</h3>
            <p className="text-xl text-muted-foreground">
              Plus, save up to 20% when bundling with the best television service.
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
                  <li>• Available with the Hotspot, Indoor, or Outdoor system</li>
                </ul>
                <h4 className="font-bold mb-3">Equipment features</h4>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Up to 20 simultaneous connected devices</li>
                  <li>• 6 hours battery autonomy after full recharge</li>
                  <li>• 3 months guarantee</li>
                </ul>
                <a
                  href="/contact"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2"
                  data-testid="button-lte-basic"
                >
                  Talk to an Agent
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
                  <li>• Available with the Hotspot, Indoor, or Outdoor system</li>
                </ul>
                <h4 className="font-bold mb-3">Equipment features</h4>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Up to 20 simultaneous connected devices</li>
                  <li>• 6 hours battery autonomy after full recharge</li>
                  <li>• 3 months guarantee</li>
                </ul>
                <a
                  href="/contact"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2"
                  data-testid="button-lte-regular"
                >
                  Talk to an Agent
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
                  <li>• Available with the Hotspot, Indoor, or Outdoor system</li>
                </ul>
                <h4 className="font-bold mb-3">Equipment features</h4>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>• Up to 20 simultaneous connected devices</li>
                  <li>• 6 hours battery autonomy after full recharge</li>
                  <li>• 3 months guarantee</li>
                </ul>
                <a
                  href="/contact"
                  className="w-full inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2"
                  data-testid="button-lte-premium"
                >
                  Talk to an Agent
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
              4GLTE equipment
            </h2>
            <p className="text-xl text-muted-foreground">
              Choose the 4GLTE device you need.<br />
              Choose your 4G LTE device, boost your connection, and experience the difference today!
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
                  Use this Hotspot to stay connected on the road.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Stay connected wherever you go, from your car to any public space. Enjoy blazing speeds and share connectivity with up to 8 friends.
                </p>
                <a
                  href="/contact"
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
                  Indoor LTE with built-in battery and Wifi.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  This all-in-one solution offers built-in battery backup and Wi-Fi connectivity, ensuring uninterrupted service and exceptional indoor coverage.
                </p>
                <a
                  href="/contact"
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
                  Designed for advanced needs, this device extends flexible Wi-Fi and VoIP/VoLTE coverage, perfect for comprehensive outdoor CPE setups.
                </p>
                <a
                  href="/contact"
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
                  Have older equipment from us or another provider?<br />
                  No problem, we've got you covered.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                  data-testid="button-bring-equipment"
                >
                  Speak With an Expert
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
                  Experience high-speed internet nationwide.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
                  data-testid="button-airfiber"
                >
                  Speak With an Expert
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
              High-speed wireless internet solutions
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
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Not ready to commit?
            </h2>
            <p className="text-2xl text-muted-foreground mb-8">
              Go prepaid with Alèz.
            </p>
            <p className="text-xl text-muted-foreground mb-12">
              Use selfcare to top-up your account.
            </p>
            <a
              href="/topup"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
              data-testid="link-topup"
            >
              Top-up
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="hover-elevate">
              <CardContent className="p-10">
                <h3 className="text-3xl font-bold mb-6">Daily plans</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  Enjoy unlimited access on Haiti's best 4G LTE network without data caps. Stay connected continuously.
                </p>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Unlimited daily internet access</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>No data caps or throttling</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>4G LTE speeds nationwide</span>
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
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2 w-full"
                  data-testid="button-daily-plans"
                >
                  Learn More
                </a>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardContent className="p-10">
                <h3 className="text-3xl font-bold mb-6">Volume plans</h3>
                <p className="text-lg text-muted-foreground mb-8">
                  Pay for what you really need with our volume plan. Experience blazing speed all day long.
                </p>
                <ul className="space-y-3 text-muted-foreground mb-8">
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Choose your data volume</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Pay only for what you use</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Blazing 4G LTE speeds</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Flexible usage options</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                    <span>Top-up anytime</span>
                  </li>
                </ul>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-semibold hover-elevate active-elevate-2 w-full"
                  data-testid="button-volume-plans"
                >
                  Learn More
                </a>
              </CardContent>
            </Card>
          </div>

          <div className="bg-background rounded-lg p-12 text-center">
            <h3 className="text-3xl font-bold mb-6">Device and services.</h3>
            <p className="text-xl text-muted-foreground mb-8">
              Make the most of your Access Haiti experience with the latest in technologies and services.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover-elevate active-elevate-2"
              data-testid="button-speak-expert"
            >
              Speak with an Expert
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
