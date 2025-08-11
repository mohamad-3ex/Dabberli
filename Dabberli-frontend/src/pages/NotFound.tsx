// Added based on conversation requirement
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center">
      <h1 className="mb-2 text-3xl font-bold">404</h1>
      <p className="mb-4">الصفحة غير موجودة</p>
      <Link to="/" className="btn-primary">عودة للصفحة الرئيسية</Link>
    </div>
  )
}