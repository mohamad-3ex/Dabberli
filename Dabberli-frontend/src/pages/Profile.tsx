// Added based on conversation requirement
import { useState } from 'react'
import Input from '@/components/Input'
import GradientButton from '@/components/GradientButton'

export default function Profile() {
  const [isProvider, setIsProvider] = useState(false)
  const [docUploaded, setDocUploaded] = useState(false)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">الملف الشخصي</h1>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={isProvider} onChange={(e) => setIsProvider(e.target.checked)} />
        <span>التسجيل كمزود خدمة (يتطلب تحقق وثائق للمهن الحساسة)</span>
      </label>

      {isProvider && (
        <div className="space-y-3">
          <Input label="المهنة" placeholder="مثال: كهربائي" />
          <div>
            <label className="mb-1 block text-sm font-medium">رفع الوثائق</label>
            <input type="file" accept="image/*,application/pdf" onChange={() => setDocUploaded(true)} />
            {docUploaded && <p className="text-xs text-green-700">تم رفع الوثيقة بنجاح. بانتظار التحقق.</p>}
          </div>
          <GradientButton>حفظ</GradientButton>
        </div>
      )}
    </div>
  )
}