function Payments() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">الدفع</h1>
      <div className="card">
        <h2 className="font-semibold">المرحلة الأولى (إطلاق)</h2>
        <p className="text-sm">التطبيق مجاني بالكامل — لا عمولات.</p>
      </div>
      <div className="card">
        <h2 className="font-semibold">المرحلة الثانية</h2>
        <p className="text-sm">الدفع عبر MTN Cash و Syriatel Cash. تعبئة الرصيد داخل التطبيق ثم الدفع واحتساب عمولة ثابتة.</p>
        <div className="mt-3 space-y-2">
          <select className="rounded-xl border px-3 py-2">
            <option>رصيد المحفظة</option>
            <option>تعبئة عبر MTN</option>
            <option>تعبئة عبر Syriatel</option>
          </select>
          <div className="text-xs text-gray-600">سيتم عرض رقم المحفظة وإدخال كود OTP لإتمام التعبئة.</div>
        </div>
      </div>
    </div>
  )
}

export default Payments