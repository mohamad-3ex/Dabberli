// Added based on conversation requirement
export type Provider = {
  id: string
  name: string
  rating?: number
  profession?: string
}

export default function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">{provider.name}</h3>
        <span className="text-sm">⭐ {provider.rating ?? 'جديد'}</span>
      </div>
      {provider.profession && <p className="text-sm text-gray-600">{provider.profession}</p>}
    </div>
  )
}