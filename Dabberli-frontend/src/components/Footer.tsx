import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-10 bg-white/70 py-6 text-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-gray-600">© {new Date().getFullYear()} Dabberli</p>
          <nav className="flex flex-wrap gap-4">
            <Link to="/about">من نحن</Link>
            <Link to="/contact">اتصل بنا</Link>
            <Link to="/terms">الشروط</Link>
            <Link to="/privacy">الخصوصية</Link>
            <Link to="/help">مساعدة</Link>
            <Link to="/faq">الأسئلة الشائعة</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}