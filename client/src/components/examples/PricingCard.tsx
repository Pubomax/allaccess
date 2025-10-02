import PricingCard from '../PricingCard'

export default function PricingCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
        <PricingCard
          name="Fibre 100 Mbps"
          price="50"
          features={[
            "Internet 100 Mbps",
            "TV Télehaiti incluse (175+ chaînes HD)",
            "WiFi de base gratuit",
            "Données illimitées",
            "Installation gratuite*"
          ]}
          ctaLabel="Choisir ce plan"
          ctaHref="/internet"
        />
        <PricingCard
          name="All-Access"
          price="69"
          badge="Plus Populaire"
          highlighted
          features={[
            "Internet Fibre rapide",
            "Mobile 4G LTE illimité",
            "175+ chaînes TV HD",
            "Économisez 50% sur 3e service",
            "Support VIP"
          ]}
          ctaLabel="Choisir ce plan"
          ctaHref="/forfaits"
        />
        <PricingCard
          name="Mobile 4G LTE"
          price="39.99"
          features={[
            "Données illimitées 4G LTE",
            "Jusqu'à 8 appareils connectés",
            "Vitesse upload 75 Mbps",
            "Batterie de secours intégrée",
            "Couverture nationale"
          ]}
          ctaLabel="Choisir ce plan"
          ctaHref="/mobile"
        />
      </div>
    </div>
  )
}
