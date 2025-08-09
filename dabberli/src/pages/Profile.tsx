function Profile() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center gap-4">
        <img src="/avatar.webp" alt="الصورة الشخصية" className="w-20 h-20 rounded-full" loading="lazy" />
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">أحمد علي</h1>
            <span className="text-sm text-emerald-700">موثق ✓</span>
          </div>
          <div className="text-yellow-500">★★★★★</div>
        </div>
        <button className="button-secondary ml-auto">تعديل الملف</button>
      </div>
      <div className="mt-6">
        <nav className="flex gap-3 text-sm">
          {['Overview','Services','Reviews','Portfolio','Documents'].map((t)=> (
            <button key={t} className="button-secondary">{t}</button>
          ))}
        </nav>
        <div className="mt-4 card">
          <p className="text-sm text-gray-600">اكتب نبذة عنك وخبراتك</p>
        </div>
        <div className="mt-4 flex gap-2">
          <button className="button-secondary">أضف خدمة</button>
          <button className="button-primary">ارفع وثائق</button>
        </div>
      </div>
    </div>
  )
}

export default Profile