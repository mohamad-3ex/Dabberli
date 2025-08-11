// Added based on conversation requirement
import JobCard, { Job } from '@/components/JobCard'

const jobs: Job[] = Array.from({ length: 8 }).map((_, i) => ({
  id: String(i + 1),
  title: `مهمة رقم ${i + 1}`,
  description: 'وصف موجز للطلب المطلوب تنفيذه.'
}))

export default function Marketplace() {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">السوق</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {jobs.map((j) => (
          <JobCard key={j.id} job={j} />
        ))}
      </div>
    </div>
  )
}