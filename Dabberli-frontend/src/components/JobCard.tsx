import { Link } from 'react-router-dom'
import LazyImage from '@/components/LazyImage'

export type Job = {
  id: string
  title: string
  description: string
  budget?: number
  imageUrl?: string
}

export default function JobCard({ job }: { job: Job }) {
  return (
    <article className="card flex gap-4">
      {job.imageUrl && (
        <LazyImage
          src={job.imageUrl}
          alt={job.title}
          width={96}
          height={96}
          className="h-24 w-24 rounded-xl object-cover"
        />
      )}
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{job.title}</h3>
        <p className="text-sm text-gray-600">{job.description}</p>
        {job.budget && <p className="mt-1 text-sm">الميزانية: {job.budget} ل.س</p>}
        <div className="mt-3">
          <Link to={`/requests/${job.id}`} className="btn-primary">عرض التفاصيل</Link>
        </div>
      </div>
    </article>
  )}