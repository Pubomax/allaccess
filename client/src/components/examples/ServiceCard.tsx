import ServiceCard from '../ServiceCard'
import { Wifi, Smartphone, Tv } from 'lucide-react'
import fiberImage from '@assets/generated_images/Fiber_optic_cables_glowing_10bfe084.png'
import mobileImage from '@assets/generated_images/Smartphone_with_Haiti_landscape_d85a1e88.png'
import tvImage from '@assets/generated_images/Living_room_with_TV_f2ec6dfb.png'

export default function ServiceCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
        <ServiceCard
          title="Internet Fibre"
          description="Vitesses jusqu'à 1 Gbps avec TV Télehaiti incluse. Plans à partir de $50/mois."
          icon={Wifi}
          ctaLabel="Explorer Internet"
          ctaHref="/internet"
          imageSrc={fiberImage}
          accentColor="primary"
        />
        <ServiceCard
          title="Mobile 4G LTE"
          description="Données illimitées avec couverture nationale. Jusqu'à 8 appareils connectés."
          icon={Smartphone}
          ctaLabel="Explorer Mobile"
          ctaHref="/mobile"
          imageSrc={mobileImage}
          accentColor="chart-2"
        />
        <ServiceCard
          title="TV Télehaiti"
          description="175+ chaînes HD avec contenu local et international. Streaming partout."
          icon={Tv}
          ctaLabel="Explorer TV"
          ctaHref="/tv"
          imageSrc={tvImage}
          accentColor="chart-3"
        />
      </div>
    </div>
  )
}
