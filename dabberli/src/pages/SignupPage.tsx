import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';

const governorates = [
  'دمشق','ريف دمشق','حلب','حمص','حماة','اللاذقية','طرطوس','إدلب','الرقة','دير الزور','الحسكة','السويداء','درعا','القنيطرة',
] as const;

const schema = z.object({
  phone: z.string().regex(/^\+?963\d{9}$/,{ message: 'أدخل رقم سوري صالح بصيغة +963xxxxxxxxx' }),
  fullName: z.string().min(2,'رجاءً أدخل الاسم الكامل'),
  governorate: z.enum(governorates),
  accountType: z.enum(['consumer','provider']),
  password: z.string().min(8,'كلمة المرور لا تقل عن 8 محارف').regex(/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)/,'يُفضل احتواء الكلمة على حروف كبيرة وصغيرة وأرقام'),
  confirmPassword: z.string(),
  remember: z.boolean().optional(),
  above16: z.literal(true, { message: 'يجب تأكيد أن عمرك فوق 16 سنة' }),
}).refine((d) => d.password === d.confirmPassword, { path: ['confirmPassword'], message: 'كلمتا المرور غير متطابقتين' });

type FormValues = z.infer<typeof schema>;

type Particle = { id: number; x: number; y: number; size: number; duration: number; delay: number };
function Particles() {
  const [particles, setParticles] = useState<Particle[]>([]);
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const count = reduce ? 0 : (window.innerWidth < 768 ? 10 : 18);
    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 18 + 10,
      delay: i * 0.35,
    }));
    setParticles(generated);
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <div key={p.id} className="absolute bg-white/30 rounded-full" style={{ right: `${p.x}%`, top: `${p.y}%`, width: `${p.size}px`, height: `${p.size}px`, animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite` as any }} />
      ))}
    </div>
  );
}

function strength(pass: string) {
  let s = 0;
  if (pass.length >= 8) s++;
  if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) s++;
  if (/\d/.test(pass)) s++;
  if (/[^a-zA-Z0-9]/.test(pass)) s++;
  return s; // 0..4
}

export default function SignupPage() {
  const [show, setShow] = useState(false);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onBlur' });
  const pwd = watch('password') || '';
  const level = strength(pwd);

  const onSubmit = async () => {
    await new Promise(r => setTimeout(r, 800));
    alert('تم إنشاء الحساب مبدئيًا. سيتم إرسال رمز تحقق SMS لاحقًا.');
  };

  return (
    <div className="bg-sky-gradient min-h-screen flex items-center justify-center relative px-4 py-12">
      <Particles />
      <div className="relative z-10 w-full max-w-xl">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-blue-500 to-cyan-500 text-white w-12 h-12 rounded-full shadow">
            <span className="text-2xl">⚡</span>
          </div>
          <div className="mt-3 text-3xl font-bold text-gray-800">دبّرلي</div>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1 text-center">ابدأ فرصتك معنا الآن 🚀</h1>
          <p className="text-gray-600 text-center mb-6">أنشئ حساباً جديداً</p>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                <input type="tel" placeholder="+963xxxxxxxxx" dir="rtl" className="w-full rounded-2xl border-gray-200 focus:border-blue-500 focus:ring-blue-200" {...register('phone')} />
                {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                <input type="text" placeholder="الاسم الكامل" dir="rtl" className="w-full rounded-2xl border-gray-200 focus:border-blue-500 focus:ring-blue-200" {...register('fullName')} />
                {errors.fullName && <p className="text-red-600 text-sm mt-1">{errors.fullName.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">المحافظة</label>
                <select dir="rtl" className="w-full rounded-2xl border-gray-200 focus:border-blue-500 focus:ring-blue-200 appearance-none pr-10" {...register('governorate')}>
                  <option value="" hidden>اختر المحافظة</option>
                  {governorates.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                {errors.governorate && <p className="text-red-600 text-sm mt-1">{errors.governorate.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">نوع الحساب</label>
                <div className="flex gap-3">
                  <label className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-gray-200 py-3 cursor-pointer hover:border-blue-400">
                    <input type="radio" value="consumer" className="text-blue-600" {...register('accountType')} />
                    <span>أبحث عن خدمة</span>
                  </label>
                  <label className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-gray-200 py-3 cursor-pointer hover:border-blue-400">
                    <input type="radio" value="provider" className="text-blue-600" {...register('accountType')} />
                    <span>أقدم خدمات</span>
                  </label>
                </div>
                {errors.accountType && <p className="text-red-600 text-sm mt-1">{errors.accountType.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
                <div className="relative">
                  <input type={show ? 'text' : 'password'} placeholder="••••••••" dir="rtl" className="w-full rounded-2xl border-gray-200 focus:border-blue-500 focus:ring-blue-200 pr-10" {...register('password')} />
                  <button type="button" aria-label={show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'} onClick={() => setShow(s => !s)} className="absolute inset-y-0 left-0 px-3 text-gray-500 hover:text-blue-600">{show ? '👁️‍🗨️' : '👁️'}</button>
                </div>
                {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>}
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2.5">
                  <div className={`${level===0?'w-0':level===1?'w-1/4 bg-red-500':level===2?'w-2/4 bg-yellow-500':level===3?'w-3/4 bg-blue-500':'w-full bg-green-500'} h-2.5 rounded-full transition-all`}></div>
                </div>
                <p className={`text-xs mt-1 ${level<=1?'text-red-600':level===2?'text-yellow-600':'text-green-600'}`}>{level<=1?'ضعيفة':level===2?'متوسطة':'قوية'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">تأكيد كلمة المرور</label>
                <input type={show ? 'text' : 'password'} placeholder="••••••••" dir="rtl" className="w-full rounded-2xl border-gray-200 focus:border-blue-500 focus:ring-blue-200" {...register('confirmPassword')} />
                {errors.confirmPassword && <p className="text-red-600 text-sm mt-1">{errors.confirmPassword.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" className="rounded text-blue-600" {...register('remember')} />
                <span className="text-gray-700">تذكرني</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" className="rounded text-blue-600" {...register('above16')} />
                <span className="text-gray-700">أؤكد أنني فوق 16 سنة</span>
              </label>
              {errors.above16 && <p className="text-red-600 text-sm mt-1 md:col-span-2">{errors.above16.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-3 shadow hover:opacity-95 disabled:opacity-70">سجّل حسابي الآن</button>

            <div className="flex items-center my-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="px-3 text-gray-500 text-sm">أو</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <button type="button" className="w-full rounded-full bg-white border-2 border-gray-200 py-3 font-bold text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2">
              <img src="/google.svg" alt="Google" width="20" height="20" />
              التسجيل بـ Google
            </button>
          </form>

          <div className="text-center text-sm mt-6">
            <span className="text-gray-600">عندك حساب؟ </span>
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">سجّل دخول</Link>
          </div>

          <div className="mt-4 text-xs text-gray-500 space-y-1">
            <p>بالتسجيل أنت توافق على سياسة الخصوصية.</p>
            <p>ننصح بكلمة مرور قوية تضم حروفًا كبيرة وصغيرة وأرقامًا ورمزًا خاصًا.</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0);opacity:.6} 50%{transform:translateY(-18px);opacity:1} }
      `}</style>
    </div>
  );
}