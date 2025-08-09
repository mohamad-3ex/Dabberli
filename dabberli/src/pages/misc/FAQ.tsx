import { useState } from 'react'

function FAQ() {
  const [q, setQ] = useState('')
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">الأسئلة الشائعة</h1>
      <input className="w-full rounded-xl border px-3 py-2 mb-3" placeholder="ابحث في الأسئلة" value={q} onChange={(e)=>setQ(e.target.value)} />
      {[{q:'كيف أسجّل؟',a:'من صفحة التسجيل.'},{q:'هل هناك عمولات؟',a:'في الإطلاق لا توجد عمولات.'}].filter(item=>item.q.includes(q)).map((item,i)=> (
        <details className="card mb-2" key={i}><summary>{item.q}</summary><div className="mt-2 text-sm">{item.a}</div></details>
      ))}
    </div>
  )
}

export default FAQ