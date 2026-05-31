type Params = { params: { slug: string } }

const postMap: Record<string, { title: string; content: string }> = {
  'how-to-launch': {
    title: 'How to Launch a High-Converting Website',
    content: 'Content: Plan, design, develop, and measure. (Sample post)'
  },
  'stripe-vs-paystack': {
    title: 'Why I use Paystack for Payments',
    content: 'Content: Paystack pros, cons, and USD support. (Sample post)'
  }
}

export default function PostPage({ params }: Params){
  const post = postMap[params.slug]
  if(!post) return <div className="container mx-auto px-4 py-12">Post not found</div>
  return (
    <article className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
      <div className="prose text-muted">{post.content}</div>
    </article>
  )
}
