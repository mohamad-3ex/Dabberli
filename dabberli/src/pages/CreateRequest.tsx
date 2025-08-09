function CreateRequest() {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">إنشاء طلب</h1>
      <form className="space-y-4">
        <input className="w-full rounded-xl border px-3 py-2" placeholder="عنوان مختصر وواضح" aria-invalid={false} />
        <select className="w-full rounded-xl border px-3 py-2"><option>اختر الفئة</option></select>
        <textarea className="w-full rounded-xl border px-3 py-2" rows={6} placeholder="اشرح طلبك بالتفصيل: المهمة، الوقت، أي تعليمات خاصة"></textarea>
        <select className="w-full rounded-xl border px-3 py-2"><option>اختر المحافظة</option></select>
        <div className="grid grid-cols-2 gap-3">
          <input type="number" className="rounded-xl border px-3 py-2" placeholder="الحد الأدنى" />
          <input type="number" className="rounded-xl border px-3 py-2" placeholder="الحد الأقصى" />
        </div>
        <div>
          <label className="block text-sm mb-1">المرفقات (حتى 5، 5MB)</label>
          <input type="file" multiple className="w-full" aria-describedby="attach-help" />
          <div id="attach-help" className="text-xs text-gray-600">jpg, png, pdf — الحد 5 ميغابايت</div>
        </div>
        <button className="button-primary">نشر الطلب</button>
        <div className="text-sm text-red-600">{/* Fixed based on missing feature from conversation */}</div>
      </form>
    </div>
  )
}

export default CreateRequest