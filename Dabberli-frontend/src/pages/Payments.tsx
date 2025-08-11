// Added based on conversation requirement
import { useState } from 'react'
import GradientButton from '@/components/GradientButton'

export default function Payments() {
  const [phase, setPhase] = useState<'free' | 'topup' | 'otp' | 'done'>('free')
  const [provider, setProvider] = useState<'mtn' | 'syriatel' | null>(null)

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">الدفع</h1>
      {phase === 'free' && (
        <div className="card">
          <p>المرحلة الحالية: مجانية عند الإطلاق. لا توجد عمولات.</p>
          <div className="mt-3">
            <GradientButton onClick={() => setPhase('topup')}>تعبئة الرصيد</GradientButton>
          </div>
        </div>
      )}

      {phase === 'topup' && (
        <div className="card space-y-3">
          <p>اختر موفر الدفع:</p>
          <div className="flex gap-2">
            <GradientButton variant="emerald" onClick={() => { setProvider('mtn'); setPhase('otp') }}>MTN Cash</GradientButton>
            <GradientButton variant="accent" onClick={() => { setProvider('syriatel'); setPhase('otp') }}>Syriatel Cash</GradientButton>
          </div>
        </div>
      )}

      {phase === 'otp' && provider && (
        <div className="card space-y-2">
          <p>رقم المحفظة: <strong>{provider === 'mtn' ? '0999 123 456' : '0933 123 456'}</strong></p>
          <p>العمولة: 3% + 1000 ل.س</p>
          <p>أدخل كود التأكيد (OTP) الذي يصلك عبر رسالة لإتمام العملية.</p>
          <input className="w-full rounded-xl border border-gray-300 px-3 py-2" placeholder="أدخل الكود" />
          <GradientButton onClick={() => setPhase('done')}>تأكيد</GradientButton>
        </div>
      )}

      {phase === 'done' && (
        <div className="card text-green-700">تمت عملية التعبئة بنجاح!</div>
      )}
    </div>
  )
}