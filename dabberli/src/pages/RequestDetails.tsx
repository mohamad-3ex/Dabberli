function RequestDetails() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold">عنوان الطلب الكامل</h1>
        <div className="card flex items-center gap-3">
          <img src="/avatar.webp" alt="صاحب الطلب" className="w-10 h-10 rounded-full" loading="lazy" />
          <div>
            <div className="font-semibold">محمد أحمد</div>
            <div className="text-yellow-500 text-sm">★★★★★</div>
          </div>
          <div className="text-sm ml-auto">منذ ساعتين</div>
        </div>
        <div className="card">
          <p>وصف طويل للطلب مع جميع التفاصيل والصور والمرفقات.</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[1,2,3,4].map((i)=> (
              <picture key={i}>
                <source srcSet={`/img-${i}.avif`} type="image/avif" />
                <source srcSet={`/img-${i}.webp`} type="image/webp" />
                <img src={`/img-${i}.jpg`} alt={`صورة ${i}`} loading="lazy" className="w-full h-40 object-cover rounded" />
              </picture>
            ))}
          </div>
        </div>
        <section className="space-y-2">
          <h2 className="font-bold">العروض الواردة</h2>
          {[1,2].map((i)=> (
            <div key={i} className="card">عرض رقم {i}</div>
          ))}
        </section>
      </div>
      <aside className="space-y-4">
        <div className="card">
          <div className="font-bold mb-2">الميزانية</div>
          <div className="text-2xl">50 - 100 SYP</div>
          <button className="button-primary w-full mt-3" aria-label="قدّم عرضك الآن">قدّم عرضك الآن</button>
          <button className="button-secondary w-full mt-2" aria-label="تواصل">تواصل</button>
        </div>
        <form className="card space-y-3">
          <h3 className="font-semibold">أرسل عرضك</h3>
          <input type="number" placeholder="السعر" className="w-full rounded-xl border px-3 py-2" />
          <textarea placeholder="اكتب عرضك باختصار..." className="w-full rounded-xl border px-3 py-2" rows={4} />
          <button className="button-primary w-full">إرسال العرض</button>
        </form>
      </aside>
    </div>
  )
}

export default RequestDetails