// Added based on conversation requirement
import { useState } from 'react'
import Input from '@/components/Input'
import Modal from '@/components/Modal'
import GradientButton from '@/components/GradientButton'

export default function CreateRequest() {
  const [open, setOpen] = useState(false)
  return (
    <form className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-bold">إنشاء طلب</h1>
      <Input label="العنوان" placeholder="مثال: إصلاح تسريب" required />
      <Input label="الميزانية (اختياري)" type="number" placeholder="50000" />
      <Input label="تفاصيل" placeholder="صف قصير للطلب" />
      <GradientButton type="button" onClick={() => setOpen(true)}>
        نشر الطلب
      </GradientButton>
      <Modal open={open} onClose={() => setOpen(false)} title="تأكيد النشر">
        <p>هل تريد نشر الطلب الآن؟</p>
        <div className="mt-4 flex justify-end gap-2">
          <button className="btn-primary" onClick={() => setOpen(false)}>حسنًا</button>
        </div>
      </Modal>
    </form>
  )
}