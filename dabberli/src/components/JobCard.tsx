import { memo } from 'react'

export interface JobCardProps {
  title: string
  description: string
  budget?: string
  aiRecommended?: boolean
  onView?: () => void
  onBid?: () => void
}

function JobCardBase({ title, description, budget, aiRecommended, onView, onBid }: JobCardProps) {
  return (
    <article className="card">
      <header className="flex items-start justify-between gap-2">
        <h3 className="font-bold text-lg" title={title}>{title.slice(0, 60)}</h3>
        {aiRecommended && <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded">توصية AI</span>}
      </header>
      <div className="mt-2 text-sm text-gray-700 line-clamp-3">{description.slice(0, 120)}</div>
      {budget && <div className="mt-2 text-sm">الميزانية: {budget}</div>}
      <div className="mt-3 flex gap-2">
        <button onClick={onView} className="button-primary" aria-label="عرض التفاصيل">عرض التفاصيل</button>
        <button onClick={onBid} className="button-secondary" aria-label="قدّم عرضك">قدّم عرضك</button>
      </div>
    </article>
  )
}

const JobCard = memo(JobCardBase)
export default JobCard