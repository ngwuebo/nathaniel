import PurchaseButton from '../../../components/PurchaseButton'

const productMap: Record<string, any> = {
  'starter-website': { title: 'Starter Website', price: 1200, description: 'A lightweight starter website to get you online quickly.' },
  'business-website': { title: 'Business Website', price: 2500, description: 'Professional site tailored for businesses.' },
  'ecommerce': { title: 'E-Commerce Website', price: 4500, description: 'Full-featured e-commerce, payment, and order management.' }
}

export default function ProductPage({ params }: { params: { slug: string } }){
  const product = productMap[params.slug]
  if(!product) return <div className="container mx-auto px-4 py-12">Product not found</div>

  return (
    <section className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
      <p className="text-muted mb-6">{product.description}</p>
      <div className="flex items-center gap-4">
        <div className="text-xl font-semibold">${product.price}</div>
        <PurchaseButton amount={product.price} product={product.title} />
      </div>
    </section>
  )
}
