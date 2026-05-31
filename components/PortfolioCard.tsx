type Props = {
  title: string
  description?: string
  image?: string
  url?: string
  repo?: string
  tags?: string[]
}

export default function PortfolioCard({title, description, image, url, repo, tags}: Props){
  return (
    <article className="border border-borderGray rounded-lg overflow-hidden bg-white">
      {image && <img src={image} alt={title} className="w-full h-44 object-cover" />}
      <div className="p-4">
        <h4 className="font-semibold mb-2">{title}</h4>
        <p className="text-sm text-muted mb-3">{description}</p>
        <div className="flex items-center justify-between">
          <div className="space-x-2">
            {url && <a href={url} className="text-sky text-sm">Live</a>}
            {repo && <a href={repo} className="text-muted text-sm">Repo</a>}
          </div>
          <div className="text-xs text-muted">{tags?.join(' · ')}</div>
        </div>
      </div>
    </article>
  )
}
