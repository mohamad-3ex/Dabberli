// Added based on conversation requirement
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="backdrop-blur supports-[backdrop-filter]:bg-white/70 sticky top-0 z-30 bg-white/60 shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2" aria-label="Dabberli Home">
          <span className="inline-block h-8 w-8 rounded-full bg-gradient-to-br from-primary-from to-primary-to" aria-hidden="true" />
          <span className="text-lg font-bold">Dabberli</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-4">
          <NavLink to="/marketplace" className={({ isActive }) => isActive ? 'font-semibold' : ''}>السوق</NavLink>
          <NavLink to="/requests/new" className={({ isActive }) => isActive ? 'font-semibold' : ''}>إنشاء طلب</NavLink>
          <NavLink to="/messages" className={({ isActive }) => isActive ? 'font-semibold' : ''}>الرسائل</NavLink>
          <NavLink to="/notifications" className={({ isActive }) => isActive ? 'font-semibold' : ''}>الإشعارات</NavLink>
          <NavLink to="/auth/login" className="btn-primary">دخول</NavLink>
        </nav>
      </div>
    </header>
  )
}