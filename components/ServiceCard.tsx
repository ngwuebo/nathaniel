type Props = {
  title: string
  description: string
  price?: string
}

export default function ServiceCard({title, description, price}: Props){
  return (
    <div className="border border-borderGray rounded-lg p-4 bg-white">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted mb-4">{description}</p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{price ?? 'Starting at —'}</span>
        <button className="text-sky font-medium">Select</button>
      </div>
    </div>
  )
}
