import DealCard from '../DealCard'
import routerImage from '@assets/generated_images/Modern_wireless_router_product_0e1d4d5c.png'

export default function DealCardExample() {
  return (
    <div className="p-8 bg-background max-w-4xl">
      <DealCard
        badge="Offre Limitée"
        title="Installation Gratuite"
        description="Obtenez l'installation gratuite de votre internet fibre avec un paiement anticipé de 3 mois. Économisez jusqu'à $100."
        ctaLabel="Profiter de l'offre"
        ctaHref="/promotions"
        imageSrc={routerImage}
      />
    </div>
  )
}
