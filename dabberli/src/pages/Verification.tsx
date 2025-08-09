function Verification() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">رفع الوثائق</h1>
      <div className="card">
        <div className="border-2 border-dashed rounded-xl p-6 text-center">
          اسحب وأفلت الملفات هنا أو <button className="button-secondary">تصفّح</button>
        </div>
        <ul className="mt-3 text-sm list-disc pr-6">
          <li>هوية شخصية.pdf</li>
        </ul>
        <div className="mt-3 flex gap-2">
          <span className="px-2 py-1 text-xs rounded bg-yellow-100 text-yellow-700">قيد المراجعة</span>
          <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-700">تم التحقق</span>
          <span className="px-2 py-1 text-xs rounded bg-red-100 text-red-700">مرفوض: مثال سبب</span>
        </div>
        <div className="mt-4 flex gap-2">
          <button className="button-primary">إرسال للمراجعة</button>
          <button className="button-secondary">إلغاء</button>
        </div>
      </div>
    </div>
  )
}

export default Verification