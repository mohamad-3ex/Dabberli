import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';

const schema = z.object({
  phone: z.string().regex(/^\+?963\d{9}$/,{ message: 'الرجاء إدخال رقم سوري صالح بصيغة +963xxxxxxxxx' }),
  password: z.string().min(6,'كلمة المرور يجب ألا تقل عن 6 محارف'),
  remember: z.boolean().optional(),
});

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
        <div
          key={p.id}
          className="absolute bg-white/30 rounded-full"
          style={{
            right: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite` as any,
          }}
        />
      ))}
    </div>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onBlur' });

  const onSubmit = async (values: FormValues) => {
    await new Promise(r => setTimeout(r, 600));
    if (values.remember) {
      localStorage.setItem('remember', '1');
    } else {
      localStorage.removeItem('remember');
    }
    navigate('/signup');
  };

  return (
    <div className="bg-sky-gradient min-h-screen flex items-center justify-center relative px-4 py-12">
      <Particles />
      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center bg-gradient-to-r from-blue-500 to-cyan-500 text-white w-12 h-12 rounded-full shadow">
            <span className="text-2xl">⚡</span>
          </div>
          <div className="mt-3 text-3xl font-bold text-gray-800">دبّرلي</div>
        </div>
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1 text-center">رجعنا نشتاقلك ❤️</h1>
          <p className="text-gray-600 text-center mb-6">أهلًا بعودتك! خلينا ننجز اليوم. خدماتك أو طلبك بانتظارك</p>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
              <input type="tel" placeholder="+963xxxxxxxxx" dir="rtl"
                className="w-full rounded-2xl border-gray-200 focus:border-blue-500 focus:ring-blue-200"
                {...register('phone')}
              />
              {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" dir="rtl"
                  className="w-full rounded-2xl border-gray-200 focus:border-blue-500 focus:ring-blue-200 pr-10"
                  {...register('password')}
                />
                <button type="button" aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                  onClick={() => setShowPassword(s => !s)}
                  className="absolute inset-y-0 left-0 px-3 text-gray-500 hover:text-blue-600">
                  {showPassword ? '👁️‍🗨️' : '👁️'}
                </button>
              </div>
              {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" className="rounded text-blue-600" {...register('remember')} />
                <span className="text-gray-700">تذكرني</span>
              </label>
              <button type="button" className="text-blue-600 hover:underline">نسيت كلمة المرور؟</button>
            </div>

            <button type="submit" disabled={isSubmitting}
              className="w-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-3 shadow hover:opacity-95 disabled:opacity-70">
              {isSubmitting ? 'جارٍ التحقق…' : 'تسجيل الدخول'}
            </button>

            <div className="flex items-center my-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="px-3 text-gray-500 text-sm">أو</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <button type="button" className="w-full rounded-full bg-white border-2 border-gray-200 py-3 font-bold text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2">
              <img src="/google.svg" alt="Google" width="20" height="20" />
              الدخول بـ Google
            </button>
          </form>

          <div className="text-center text-sm mt-6">
            <span className="text-gray-600">ما عندك حساب؟ </span>
            <Link to="/signup" className="text-blue-600 font-semibold hover:underline">أنشئ حساب جديد</Link>
          </div>

          <p className="mt-4 text-xs text-gray-500 text-center">معلوماتك محمية ومشفّرة، نحن نحترم خصوصيتك</p>
        </div>
      </div>

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0);opacity:.6} 50%{transform:translateY(-18px);opacity:1} }
      `}</style>
    </div>
  );
}