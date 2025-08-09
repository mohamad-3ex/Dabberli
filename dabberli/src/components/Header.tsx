import { useCallback, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Header() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [gov, setGov] = useState('')

  const isDisabled = useMemo(() => query.trim().length === 0, [query])

  const onSearch = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault()
      navigate(`/marketplace?q=${encodeURIComponent(query)}&g=${encodeURIComponent(gov)}`)
    },
    [navigate, query, gov],
  )

  return (
    <header className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2" aria-label="الرئيسية">
          <span className="inline-block w-8 h-8 rounded-full" style={{backgroundImage:`linear-gradient(to right,var(--color-primary-from),var(--color-primary-to))`}} />
          <span className="font-bold text-lg">Dabberli</span>
        </Link>
        <form onSubmit={onSearch} className="flex-1 flex items-center gap-2 max-w-3xl mx-auto">
          <input
            aria-label="ابحث عن خدمة أو مهنة"
            placeholder="ابحث عن خدمة أو مهنة"
            className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400"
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
            <option>ريف دمشق</option>
            <option>حلب</option>
            <option>حمص</option>
            <option>حماة</option>
            <option>اللاذقية</option>
            <option>طرطوس</option>
            <option>درعا</option>
            <option>القنيطرة</option>
            <option>السويداء</option>
            <option>دير الزور</option>
            <option>الرقة</option>
            <option>الحسكة</option>
            <option>إدلب</option>
          </select>
          <button type="submit" className="button-primary" aria-label="ابحث الآن" disabled={isDisabled}>
            ابحث الآن
          </button>
        </form>
        <button className="button-secondary" aria-label="تغيير اللغة">العربية</button>
        <Link to="/notifications" className="button-secondary" aria-label="الإشعارات">🔔</Link>
        <Link to="/profile/1" className="ml-1" aria-label="الملف الشخصي">
          <img src="/avatar.webp" alt="صورة الملف" className="w-9 h-9 rounded-full border" loading="lazy" />
        </Link>
      </div>
    </header>
  )
}

export default Header