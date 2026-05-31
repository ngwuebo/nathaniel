import PortfolioCard from '../../components/PortfolioCard'

export default async function PortfolioPage(){
  // Try to fetch GitHub repos via the API route; if it fails, show placeholder projects
  let repos = []
  try{
    const res = await fetch('/api/github')
    if(res.ok) repos = await res.json()
  }catch(e){
    // ignore
  }

  const sampleProjects = [
    { title: 'Acme Landing', description: 'Marketing landing page for a SaaS.', tags: ['Landing'] },
    { title: 'ShopX', description: 'E-commerce store with Stripe integration.', tags: ['E-Commerce'] }
  ]

  const projects = repos.length ? repos.slice(0,6).map((r: any)=>({ title: r.name, description: r.description, repo: r.html_url })) : sampleProjects

  return (
    <section id="portfolio" className="container mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-6">Portfolio</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p:any)=> (
          <PortfolioCard key={p.title} title={p.title} description={p.description} repo={p.repo} tags={p.tags} />
        ))}
      </div>
    </section>
  )
}
