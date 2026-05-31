const posts = [
  { slug: 'how-to-launch', title: 'How to Launch a High-Converting Website', excerpt: 'A step-by-step guide to launching websites that convert.' },
  { slug: 'stripe-vs-paystack', title: 'Why I use Paystack for Payments', excerpt: 'Comparing payment providers and why Paystack works for USD flows.' }
]

export default function BlogPage(){
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Blog</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map(p=> (
          <article key={p.slug} className="border border-borderGray rounded p-4 bg-white">
            <h3 className="font-semibold mb-2"><a href={`/blog/${p.slug}`} className="text-primary">{p.title}</a></h3>
            <p className="text-sm text-muted">{p.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
