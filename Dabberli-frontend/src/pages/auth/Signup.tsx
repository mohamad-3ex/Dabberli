// Added based on conversation requirement
import Input from '@/components/Input'
import GradientButton from '@/components/GradientButton'

export default function Signup() {
  return (
    <form className="mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">إنشاء حساب</h1>
      <Input label="الاسم الكامل" placeholder="محمد أحمد" required />
      <Input label="البريد الإلكتروني" placeholder="example@mail.com" type="email" required />
      <Input label="كلمة المرور" placeholder="********" type="password" required />
      <GradientButton type="submit">تسجيل</GradientButton>
    </form>
  )
}