import ServiceCard from '../../components/ServiceCard'
import PurchaseButton from '../../components/PurchaseButton'

export default function ServicesPage(){
  const services = [
    { title: 'Business Website', description: 'Professional websites for companies.', price: '$2,500' },
    { title: 'E-Commerce Website', description: 'Online stores and payments.', price: '$4,500' },
    { title: 'Portfolio Website', description: 'Personal branding sites.', price: '$1,200' },
    { title: 'Booking Platform', description: 'Appointment scheduling systems.', price: '$3,500' },
    { title: 'Custom Web App', description: 'Tailored software solutions.', price: 'From $6,000' }
  ]

  return (
    <section id="services" className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(s=> (
          <div key={s.title}>
            <ServiceCard title={s.title} description={s.description} price={s.price} />
            <div className="mt-3">
              <PurchaseButton amount={Number(String(s.price).replace(/[^0-9\.]/g,''))} product={s.title} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
