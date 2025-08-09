import { useState } from 'react'

function Signup() {
  const [accountType, setAccountType] = useState<'seeker'|'provider'>('seeker')
  const [isSensitive, setIsSensitive] = useState(false)

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">إنشاء حساب</h1>
      <form className="space-y-4">
        <div>
          <label className="block text-sm mb-1">رقم الهاتف</label>
          <input type="tel" placeholder="+963 9xx xxx xxx" className="w-full rounded-xl border px-3 py-2" aria-describedby="phone-help" />
          <div id="phone-help" className="text-xs text-gray-600">سنستخدم رقم هاتفك للتواصل</div>
        </div>
        <div>
          <label className="block text-sm mb-1">الاسم الكامل</label>
          <input type="text" placeholder="الاسم الكامل" className="w-full rounded-xl border px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">المحافظة</label>
          <select className="w-full rounded-xl border px-3 py-2" defaultValue="">
            <option value="">اختر المحافظة</option>
            <option>دمشق</option>
            <option>حلب</option>
            <option>حمص</option>
          </select>
        </div>
        <div>
          <span className="block text-sm mb-1">نوع الحساب</span>
          <label className="mr-4"><input type="radio" name="type" checked={accountType==='seeker'} onChange={()=>setAccountType('seeker')} /> أبحث عن خدمة</label>
          <label><input type="radio" name="type" checked={accountType==='provider'} onChange={()=>setAccountType('provider')} /> أقدّم خدمات</label>
        </div>
        {accountType==='provider' && (
          <div className="space-y-2">
            <label className="block text-sm">التصنيفات (متعدد)</label>
            <select multiple className="w-full rounded-xl border px-3 py-2">
              <option>برمجة</option>
              <option>نجارة</option>
              <option>تصميم</option>
            </select>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" onChange={(e)=> setIsSensitive(e.target.checked)} /> أتعهد بصحة الوثائق
            </label>
          </div>
        )}
        <div>
          <label className="block text-sm mb-1">كلمة المرور</label>
          <input type="password" className="w-full rounded-xl border px-3 py-2" aria-describedby="pwd-help" />
          <div id="pwd-help" className="text-xs text-gray-600">8 أحرف على الأقل</div>
        </div>
        <button type="submit" className="button-primary w-full">سجّل حسابي الآن</button>
        <button type="button" className="button-secondary w-full">سجّل باستخدام Google</button>
        <div className="text-xs text-gray-600 text-center">بالتسجيل أنت توافق على سياسة الاستخدام</div>
      </form>
      {isSensitive && (
        <div role="dialog" aria-modal className="fixed inset-0 bg-black/40 grid place-items-center">
          <div className="card max-w-sm">
            <h2 className="font-bold mb-2">مطلوب رفع وثائق</h2>
            <p className="text-sm mb-4">نظراً لاختيار مهنة حساسة، يُرجى رفع الوثائق.</p>
            <button className="button-primary w-full">ارفع الآن</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Signup