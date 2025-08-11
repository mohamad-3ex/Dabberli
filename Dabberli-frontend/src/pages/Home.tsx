// Added based on conversation requirement
import ParticlesBackground from '@/components/ParticlesBackground'
import CategoryCard from '@/components/CategoryCard'
import JobCard, { Job } from '@/components/JobCard'
import { Link } from 'react-router-dom'

const sampleJobs: Job[] = [
  { id: '1', title: 'تصميم شعار سريع', description: 'نحتاج شعارًا لمتجر قهوة محلية.' },
  { id: '2', title: 'تركيب إنترنت منزلي', description: 'فني لتركيب راوتر وإعداد الشبكة.' }
]

export default function Home() {
  return (
    <div className="space-y-8">
      <ParticlesBackground />
      <section className="text-center">
        <h1 className="mb-4 text-3xl font-bold">مرحبًا بك في Dabberli</h1>
        <p className="text-gray-700">منصة تربطك بأفضل مزودي الخدمات</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/marketplace" className="btn-primary">استكشف السوق</Link>
          <Link to="/requests/new" className="btn-primary">أنشئ طلبًا</Link>
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-semibold">تصنيفات</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          <CategoryCard>أعمال يدوية</CategoryCard>
          <CategoryCard>تقنية</CategoryCard>
          <CategoryCard>تصميم</CategoryCard>
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-semibold">أحدث الطلبات</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {sampleJobs.map((j) => (
            <JobCard key={j.id} job={j} />
          ))}
        </div>
      </section>
    </div>
  )
}