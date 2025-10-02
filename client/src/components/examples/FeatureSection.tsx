import FeatureSection from '../FeatureSection'
import { Zap, Shield, Clock, Headphones, Wifi, TrendingUp } from 'lucide-react'

export default function FeatureSectionExample() {
  return (
    <FeatureSection
      title="Pourquoi Choisir Access Haiti?"
      subtitle="La meilleure expérience internet et mobile en Haïti"
      features={[
        {
          icon: Zap,
          title: "Vitesses Ultra-Rapides",
          description: "Jusqu'à 1 Gbps de vitesse de téléchargement pour tous vos besoins."
        },
        {
          icon: Shield,
          title: "Réseau Fiable",
          description: "Infrastructure redondante avec surveillance proactive 24/7."
        },
        {
          icon: Clock,
          title: "Installation Rapide",
          description: "Installation gratuite sous 48h avec paiement anticipé de 3 mois."
        },
        {
          icon: Headphones,
          title: "Support VIP",
          description: "Équipe de support dédiée disponible pour vous aider."
        },
        {
          icon: Wifi,
          title: "Couverture Nationale",
          description: "4G LTE disponible partout en Haïti avec données illimitées."
        },
        {
          icon: TrendingUp,
          title: "Sans Contrat",
          description: "Aucun engagement à long terme. Annulez quand vous voulez."
        }
      ]}
    />
  )
}
