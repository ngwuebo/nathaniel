import Link from 'next/link'

const products = [
  { slug: 'starter-website', title: 'Starter Website', price: 1200, excerpt: 'Basic personal or small business site' },
  { slug: 'business-website', title: 'Business Website', price: 2500, excerpt: 'Professional website for companies' },
  { slug: 'ecommerce', title: 'E-Commerce Website', price: 4500, excerpt: 'Online store with payment integration' }
]

export default function ProductsPage(){
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(p=> (
          <article key={p.slug} className="border border-borderGray rounded p-4 bg-white">
            <h3 className="font-semibold mb-2">{p.title}</h3>
            <p className="text-sm text-muted mb-4">{p.excerpt}</p>
            <div className="flex items-center justify-between">
              <div className="text-lg font-medium">${p.price}</div>
              <Link href={`/products/${p.slug}`} className="text-sky">View</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
