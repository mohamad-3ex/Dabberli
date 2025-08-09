import { useState } from 'react'
import IntroAnimation from '../components/IntroAnimation'
import { Link, useNavigate } from 'react-router-dom'

function Home() {
  const [showIntro, setShowIntro] = useState(true)
  const [query, setQuery] = useState('')
  const [gov, setGov] = useState('')
  const navigate = useNavigate()

  return (
    <div>
      {showIntro && <IntroAnimation onSkip={() => setShowIntro(false)} />}
      <section className="relative h-[60vh] grid place-items-center bg-gradient-to-br from-cyan-100 to-teal-100">
        <div className="text-center space-y-5">
          <h1 className="text-3xl md:text-5xl font-extrabold">مرحبًا بك في Dabberli</h1>
          <p className="text-gray-700">ابحث عن خدمة أو انشر طلبك بسهولة.</p>
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
            <input
              aria-label="ابحث عن خدمة أو مهنة"
              placeholder="ابحث عن خدمة أو مهنة"
              className="w-72 md:w-96 rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              aria-label="اختر المحافظة"
              className="rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              value={gov}
              onChange={(e) => setGov(e.target.value)}
            >
              <option value="">اختر المحافظة</option>
              <option>دمشق</option>
              <option>حلب</option>
              <option>حمص</option>
              <option>اللاذقية</option>
            </select>
            <button
              className="button-primary"
              aria-label="ابحث الآن"
              onClick={() => navigate(`/marketplace?q=${encodeURIComponent(query)}&g=${encodeURIComponent(gov)}`)}
            >
              ابحث الآن
            </button>
          </div>
          <div className="mt-4">
            <Link to="/create-request" className="button-primary">أنشر طلبك الآن</Link>
            {/* Added based on conversation requirement */}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="font-bold text-2xl mb-4">التصنيفات</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[{name:'برمجة',en:'Programming'},{name:'نجارة',en:'Carpentry'},{name:'سباكة',en:'Plumbing'},{name:'تصميم',en:'Design'}].map((c) => (
            <div key={c.name} className="card">
              <div className="text-2xl">🧩</div>
              <div className="mt-2 font-semibold">{c.name} <span className="text-xs text-gray-500">{c.en}</span></div>
              <div className="text-xs text-gray-600">120 طلب · 80 مزود</div>
              <button className="mt-3 button-secondary" aria-label="استعرض">استعرض</button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-3 gap-4 text-center">
          <div className="card">X خدمات متاحة</div>
          <div className="card">Y مزودين</div>
          <div className="card">Z تقييمات</div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="font-bold text-2xl mb-4">كيف يعمل</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {['نشر طلب','اختيار مقدم','إنجاز'].map((s,i)=> (
            <div key={i} className="card text-center">{s}</div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-4">
          {[1,2,3].map((i)=> (
            <div key={i} className="card">
              <div className="flex items-center gap-3">
                <img src={`/user-${i}.webp`} alt="صورة العميل" className="w-10 h-10 rounded-full" loading="lazy" />
                <div>
                  <div className="font-semibold">عميل {i}</div>
                  <div className="text-yellow-500">★★★★★</div>
                </div>
              </div>
              <p className="mt-3 text-sm">تجربة رائعة وسرعة في الإنجاز.</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home