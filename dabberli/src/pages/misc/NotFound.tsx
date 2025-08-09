import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="min-h-[60vh] grid place-items-center p-6 text-center">
      <div>
        <h1 className="text-3xl font-bold mb-2">الصفحة غير موجودة</h1>
        <Link className="button-primary" to="/">العودة إلى الصفحة الرئيسية</Link>
      </div>
    </div>
  )
}

export default NotFound