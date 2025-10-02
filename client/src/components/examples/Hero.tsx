import Hero from '../Hero'
import heroImage from '@assets/generated_images/Haitian_family_using_devices_fd6f8be7.png'

export default function HeroExample() {
  return (
    <Hero
      badge="Offre Limitée"
      title="Internet Fibre le Plus Rapide en Haïti"
      subtitle="Jusqu'à 1 Gbps avec TV Télehaiti incluse. Installation gratuite avec paiement 3 mois."
      primaryCta={{
        label: "Voir les Plans",
        href: "/internet"
      }}
      secondaryCta={{
        label: "Vérifier Couverture",
        href: "/couverture"
      }}
      imageSrc={heroImage}
      imageAlt="Famille haïtienne utilisant internet"
    />
  )
}
