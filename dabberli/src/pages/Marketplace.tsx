import JobCard from '../components/JobCard'

function Marketplace() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">تصفّح الطلبات</h1>
      <div className="card mb-4 grid md:grid-cols-5 gap-3">
        <select className="rounded-xl border px-3 py-2" defaultValue="">
          <option value="">الكل</option>
          <option>دمشق</option>
          <option>حلب</option>
        </select>
        <select className="rounded-xl border px-3 py-2">
          <option>كل التصنيفات</option>
          <option>برمجة</option>
        </select>
        <input type="range" min={0} max={100} className="w-full" aria-label="نطاق الميزانية" />
        <select className="rounded-xl border px-3 py-2">
          <option>أحدث أول</option>
          <option>أقدم أول</option>
        </select>
        <button className="button-secondary">تطبيق الفلاتر</button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {[1,2,3,4,5,6].map((i)=> (
          <JobCard key={i}
            title={`عنوان الطلب ${i}`}
            description="وصف مختصر حتى 120 حرفًا يظهر هنا لشرح الطلب باختصار."
            budget="50 - 100 SYP"
            aiRecommended={i % 2 === 0}
          />
        ))}
      </div>
    </div>
  )
}

export default Marketplace