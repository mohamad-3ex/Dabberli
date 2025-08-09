import { Link } from 'react-router-dom'

function Login() {
  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">تسجيل الدخول</h1>
      <form className="space-y-4">
        <div>
          <label className="block text-sm mb-1">رقم الهاتف</label>
          <input type="tel" placeholder="+963 9xx xxx xxx" className="w-full rounded-xl border px-3 py-2" aria-label="رقم الهاتف" />
        </div>
        <div>
          <label className="block text-sm mb-1">كلمة المرور</label>
          <input type="password" className="w-full rounded-xl border px-3 py-2" aria-label="كلمة المرور" />
        </div>
        <button type="submit" className="button-primary w-full">تسجيل الدخول</button>
        <div className="text-sm text-right">
          <Link to="/forgot" className="text-cyan-700">نسيت كلمة المرور؟</Link>
        </div>
      </form>
    </div>
  )
}

export default Login